// node harvest-track-a.js replays the snapshot. Use --live to refresh it.
const fs = require('node:fs')
const yaml = require('js-yaml')
const base = __dirname + '/../data/track-a.'
const api = 'https://api.github.com/'
const gh = 'https://github.com/'
const checked = new Date().toISOString().slice(0, 10)
const queries = ['topic:mcp-server','topic:model-context-protocol','topic:mcp','mcp server in:name,description']
const raw = {checked, queries, coverage: {}, repos: {}}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const save = () => fs.writeFileSync(base+'raw.json', JSON.stringify(raw,null,2)+'\n')

async function get(url, plain=false) {
  const headers = {}
  if (url.startsWith(api) && process.env.GITHUB_TOKEN)
    headers.Authorization = 'Bearer '+process.env.GITHUB_TOKEN
  for (let i=0; ; i++) {
    try {
      const r = await fetch(url,{headers,signal:AbortSignal.timeout(30000)})
      if (r.ok) return plain ? await r.text() : await r.json()
      const rate = r.status===429 || (r.status===403 && r.headers.get('x-ratelimit-remaining')==='0')
      if (rate && i<3) { await sleep(61000); continue }
      throw Error(String(r.status))
    } catch(e) {
      if (i>=2 || /^4/.test(e.message)) throw e
      await sleep(1500)
    }
  }
}

// Do not retain credential-like strings embedded in untrusted descriptions.
function clean(description) {
  return description?.replace(/(?:github_pat_|gh[pousr]_|sk-|xox[baprs]-|AKIA)[\w-]{12,}/gi,'[redacted]') ?? null
}

function add(r, source) {
  if (!r.full_name || !Number.isInteger(r.stargazers_count) || r.stargazers_count<=100) return
  const key = r.full_name.toLowerCase()
  const item = raw.repos[key] ??= {
    full_name:r.full_name, stars:r.stargazers_count, license:r.license?.spdx_id ?? null,
    archived:r.archived, fork:r.fork, pushed_at:r.pushed_at, default_branch:r.default_branch,
    description:clean(r.description), sources:[]
  }
  if (!item.sources.includes(source)) item.sources.push(source)
}

async function search(q, start='2008-01-01', end=checked, split=false) {
  const query = q+(split ? ' created:'+start+'..'+end : '')
  let count
  for (let page=1; ; page++) {
    const url = api+'search/repositories?q='+encodeURIComponent(query)+'&per_page=100&page='+page+'&sort=stars'
    let result = await get(url)
    if (result.incomplete_results) result=await get(url)
    if (result.incomplete_results) throw Error('incomplete page '+page)
    count ??= result.total_count
    if (count>=1000) {
      if (start===end) throw Error('daily cap')
      const mid = Math.floor((Date.parse(start)+Date.parse(end))/172800000)
      const day = n => new Date(n*86400000).toISOString().slice(0,10)
      await search(q,start,day(mid),true)
      return search(q,day(mid+1),end,true)
    }
    for (const r of result.items) add(r,query)
    if (100*page>=count) break
  }
  raw.coverage[query]=count
  console.log(query,count,Object.keys(raw.repos).length)
}
async function pool(items, size, fn) {
  const iterator=items.values()
  await Promise.all(Array.from({length:size},async()=>{
    for (const item of iterator) await fn(item)
  }))
}

async function searches() {
  await pool(queries.flatMap(q=>['101..200','201..500','501..2000','>2000'].map(b=>q+' stars:'+b)),3,async q=>{
    try { await search(q) } catch(e) { raw.coverage[q]='partial: '+e.message; console.log(q,e.message) }
  })
}

const reference = 'modelcontextprotocol/servers'
const awesome = 'punkpeye/awesome-mcp-servers'
const registry = 'https://registry.modelcontextprotocol.io/v0.1/servers'
const related = {'microsoft/playwright-mcp':'#112','upstash/context7':'#115'}
const github = 'github/github-mcp-server'
async function discover() {
  const links = new Map()
  function link(name, source) {
    const key=name.replace(/\.git$/i,'').toLowerCase()
    if (!/^[\w.-]+\/[\w.-]+$/.test(key) || key.includes('..')) return
    if (!links.has(key)) links.set(key,new Set())
    links.get(key).add(source)
  }
  for (const key of [github,...Object.keys(related)]) link(key,'issue 133')
  for (const name of [reference,awesome]) {
    link(name,'README')
    try {
      const body=await get('https://raw.githubusercontent.com/'+name+'/main/README.md',true)
      for (const m of body.matchAll(/https:\/\/github\.com\/([\w.-]+\/[\w.-]+)/gi)) link(m[1],name)
      if (name===reference) raw.referenceDirs=[...body.matchAll(/\]\(src\/([\w-]+)\)/g)].map(m=>m[1])
      raw.coverage[name]='read'
    } catch { raw.coverage[name]='unreachable' }
  }
  try {
    let cursor
    const seen=new Set()
    do {
      const page=await get(registry+'?limit=100'+(cursor?'&cursor='+encodeURIComponent(cursor):''))
      for (const {server} of page.servers) {
        const match=server.repository?.url?.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)/i)
        if (match) link(match[1],registry)
      }
      cursor=page.metadata?.nextCursor
      if (seen.has(cursor)) throw Error()
      seen.add(cursor)
    } while(cursor)
    raw.coverage[registry]='read'
  } catch { raw.coverage[registry]='unreachable or incomplete' }
  let done=0, failed=0
  console.log('links',links.size)
  await pool([...links],10,async ([key,sources])=>{
    try {
      const repo=raw.repos[key]
      if (repo) repo.sources.push(...sources)
      else {
        const r=await get(api+'repos/'+key)
        for (const source of sources) add(r,source)
      }
    } catch { failed++ }
    if (++done%500===0) { console.log(done,failed) }
  })
  raw.coverage.linked={total:done,failed}
}

const unknown='not verified'
function identify(text) {
  const t=text.replace(/\s+/g,' ')
  if (/licensing transition from the MIT License/i.test(t)) return unknown
  if (/Serena application under GPL-3.0-or-later/.test(t)) return 'GPL-3.0-or-later'
  if (/Dify is licensed under a modified version/.test(t)) return 'LicenseRef-Dify'
  const licenses=[
    [/Commons Clause/i,'LicenseRef-Commons-Clause'],
    [/Business Source License 1\.1/i,'BUSL-1.1'],
    [/Server Side Public License/i,'SSPL-1.0'],
    [/Elastic License (?:2|v2)/i,'Elastic-2.0'],
    [/Sustainable Use License/i,'LicenseRef-Sustainable-Use'],
    [/GNU AFFERO GENERAL PUBLIC LICENSE Version 3/i,'AGPL-3.0'],
    [/GNU GENERAL PUBLIC LICENSE Version 3/i,'GPL-3.0'],
    [/Apache License Version 2\.0/i,'Apache-2.0'],
    [/Permission is hereby granted, free of charge.*to deal in the Software without restriction/i,'MIT']
  ]
  const found=licenses.filter(([re])=>re.test(t))
  if (found[0]?.[1].startsWith('LicenseRef')) return found[0][1]
  return found.length===1 ? found[0][1] : unknown
}
const server=/\bmcp[- ]server\b|\bmodel context protocol (?:\(mcp\) )?server\b|mcp 服务端|mcp服务器/i
const nonserver=/\b(?:sdk|framework|client|gateway|proxy|tutorial|course|directory|collection|list of|marketplace|aggregator|manager|inspector|template|boilerplate)\b|awesome[- ]/i
async function inspect(r) {
  const key=r.full_name.toLowerCase()
  if (!r.license || r.license==='NOASSERTION') {
    r.detected=unknown
    try {
      const file=await get(api+'repos/'+key+'/license')
      r.license_url=file.html_url
      r.detected=identify(Buffer.from(file.content,'base64').toString())
    } catch { /* No readable LICENSE. */ }
  }
  const summary=r.full_name+' '+(r.description||'')
  if (r.archived || r.fork || (server.test(summary)&&!nonserver.test(summary))) return
  try {
    const url='https://raw.githubusercontent.com/'+r.full_name+'/'+r.default_branch+'/README.md'
    const body=await get(url,true)
    r.readme=url
    r.setup=/["']mcpServers["']\s*:|\b(?:start|launch|run|install|enable|configure|provides?|includes?|ships?|built-in|as) (?:the |an? |its |our )?(?:[\w.-]+ ){0,2}MCP server\b(?!s)|\bmcp\.run\(/i.test(body)
    r.mentions_server=server.test(body)
  } catch { /* Only use positive evidence. */ }
}

// Reviewed collection roots. Filter sibling tools and templates out of each tree.
const collections = {
  'n8n-io/n8n':['packages/cli/src/modules',/^mcp$/],
  'browser-use/browser-use':['browser_use',/^mcp$/],
  'langgenius/dify':['api/controllers',/^mcp$/],
  'koala73/worldmonitor':['api',/^mcp$/],
  'ruvnet/ruflo':['v3/@claude-flow',/^mcp$/],
  'cloudflare/mcp-server-cloudflare':['apps',/^(?!demo-day|sandbox-container)/],
  'supabase/mcp':['packages',/^mcp-server-/],
  'getsentry/sentry-mcp':['packages',/^mcp-server$/],
  [reference+'-archived']:['src',/.*/],
  'awslabs/mcp':['src',/mcp-server$/],
  'microsoft/mcp':['servers',/^(Azure|Fabric)\.Mcp\.Server$/],
  'upstash/context7':['packages',/^(admin-)?mcp$/],
  'waldzellai/waldzell-mcp':['servers',/^server-/],
  'koomook/data-go-mcp-servers':['src',/.*/],
  'kaseya/mcp-servers':['',/^(AUTOTASK|ITGLUE|RMM)$/],
  'aws-samples/sample-serverless-mcp-servers':['',/^state(ful|less)-mcp/],
  'twilio-labs/mcp':['packages',/^mcp$/]
}
async function directories() {
  if (raw.referenceDirs && raw.repos[reference]) {
    raw.referenceDirs=[...new Set(raw.referenceDirs)]
    raw.repos[reference].dirs=raw.referenceDirs.map(d=>'src/'+d)
  }
  for (const [key,[root,pattern]] of Object.entries(collections)) {
    if (!raw.repos[key]) continue
    try {
      const contents=await get(api+'repos/'+key+'/contents/'+root)
      raw.repos[key].dirs=contents.filter(i=>i.type==='dir'&&pattern.test(i.name)).map(i=>i.path)
    } catch { raw.coverage[key+'/contents']='unreachable' }
  }
}

function classify(key,r) {
  if (!Number.isInteger(r.stars) || r.stars<=100) return 'Star threshold not met'
  if (r.archived) return 'Archived repository'
  if (r.fork) return 'Fork'
  if (r.fork!==false) return 'Fork status not verified'
  if (r.dirs?.length || related[key] || key===github) return ''
  const summary=key+' '+(r.description||'')
  if (/mcp-marketplace|\/awesome[-_]|curated (?:list|collection)|list of .*mcp|\/best-of-|\/official-mcp-servers|^cursor\/mcp-servers/i.test(summary)) return 'List or directory'
  if (/^modelcontextprotocol\/.*sdk$|\/.*[-_]sdk$/.test(key)) return 'SDK'
  if (/\/.*(?:tutorial|for-beginners|boilerplate|template|course)|\b(?:tutorial|starter template|course on|boilerplate)\b/i.test(summary)) return 'Learning material or template'
  const explicit=server.test(summary)
  if (/mcp[- ]server (?:framework|sdk|template|generator|manager|directory|registry|scanner)|(?:build|create|develop) (?:your own |custom )?mcp servers|wraps the .*mcp server/i.test(summary))
    return 'Framework, tooling or wrapper'
  if (/\bmcp server (?:for|and|with|that|\+)|(?:built-in|local|native|and|plus|w\/) (?:an? )?mcp server\b/i.test(r.description)) return ''
  const tagged=r.sources.some(s=>s.startsWith('topic:mcp-server '))
  const listed=r.sources.includes(awesome)
  if (['mksglu/context-mode','d4vinci/scrapling','graphify-labs/graphify'].includes(key) && r.mentions_server) return ''
  if (tagged && listed && !nonserver.test(summary)) return ''
  if (/\b(?:mcp[- ]client|framework|sdk|gateway|proxy|aggregator|inspector|mcp manager|mcp hub)\b/i.test(summary)) {
    if (explicit && /(?:and |also |built-in |as (?:an? )?|includes? (?:an? )?)mcp server\b/i.test(summary)) return ''
    return 'Client, framework, SDK or intermediary without confirmed bundled server'
  }
  if (explicit && !/\b(?:manage|monitor|test|debug|build|deploy|scan|secure|host) (?:your |any |an? )?MCP server/i.test(summary)) return ''
  if (r.setup && r.mentions_server && (listed||tagged||/mcp/i.test(key))) return ''
  if ((listed || tagged) && /mcp/i.test(key) && !nonserver.test(summary)) return ''
  return 'Standalone MCP server not verified'
}

function licenseClass(id) {
  if (/^(BUSL-|SSPL-|Elastic-|LicenseRef-)/.test(id)) return 'source-available'
  if (/^(MIT|Apache-|B(SD|SL)-|ISC|MPL-|EPL-|[AL]?GPL-|Unlicense|Zlib|Artistic-|EUPL-)/.test(id) || id==='UPL-1.0' || id==='PostgreSQL') return 'osi'
  return 'unknown'
}
function render(data) {
  const {checked,coverage,repos}=data
  const failures=Object.entries(coverage).filter(([,v])=>typeof v==='string'&&v!=='read')
  const method=[
    checked+' UTC. GitHub REST search '+data.queries.join(', ')+
      ' with stars:>100 in bands 101–200, 201–500, 501–2000, >2000. Split at 1000 by creation date. See raw coverage for slices.',
    'Resolved GitHub links from '+gh+reference+' and '+gh+awesome+' READMEs and queried '+registry+'.',
    'Distinct repository links and issue seeds checked: '+coverage.linked.total+', unreadable: '+coverage.linked.failed+'.',
    ...failures.map(([k,v])=>k+': '+v+'.'),
    'GitHub REST metadata and LICENSE fallback. Server identification uses names, descriptions, directory listings, community links and README setup signals. Classification is heuristic. No runtime checks. CLI false means no CLI verified.'
  ].join(' ')
  const output={snapshot:{checked,method},candidates:[],excluded:[]}
  for (const [key,r] of Object.entries(repos).sort((a,b)=>b[1].stars-a[1].stars||(a[0]<b[0]?-1:a[0]>b[0]?1:0))) {
    const reason=classify(key,r)
    const repo=gh+r.full_name
    const id=r.detected??r.license??unknown
    const license=id.startsWith('LicenseRef-') ? unknown : id
    for (const dir of r.dirs?.length?r.dirs:[null]) {
      const slug=dir?.split('/').pop()
      const project=r.full_name.split('/')[1]
      const name=key===reference ? slug : dir ? project+'/'+slug : project
      const source=[dir?repo+'/tree/'+r.default_branch+'/'+dir:repo,api+'repos/'+r.full_name]
      if (r.license_url) source.push(r.license_url)
      if (r.readme) source.push(r.readme)
      if (r.sources.includes(awesome)) source.push(gh+awesome+'#readme')
      const item={
        name,repo,stars:r.stars,stars_checked:checked,license,license_class:licenseClass(id),
        install:unknown,platforms:unknown,mcp:!reason,cli:false,track:['A'],source,
        archived:r.archived,stars_scope:dir?'monorepo':'repo',
        not_verified:['install','platforms']
      }
      if (r.pushed_at) item.last_push=r.pushed_at.slice(0,10)
      if (id.startsWith('LicenseRef-')) item.notes='Custom license ('+id.slice(11)+'). SPDX ID not verified.'
      if (license===unknown) item.not_verified.push('license')
      if (reason) {
        item.exclusion_reason=reason
        if (reason.startsWith('List')) item.kind='list'
        if (reason==='SDK') item.kind='library'
        output.excluded.push(item)
        continue
      }
      item.kind='mcp-server'
      if (key===reference && ['filesystem','fetch','memory','sequentialthinking','time'].includes(slug))
        item.on_shelf=slug==='sequentialthinking'?'sequential-thinking':slug
      if (key===reference && license===unknown) {
        item.notes='Repository LICENSE describes an MIT to Apache-2.0 transition. License by contribution not verified.'
      }
      if (key==='willccbb/mcp-client-server') item.notes='MCP client that also ships an MCP server.'
      if (key==='ruvnet/ruflo') item.notes='Agent framework that also ships an MCP server.'
      if (key===github) item.on_shelf='github'
      if (related[key] && slug!=='admin-mcp') item.related_issue=related[key]
      if (!item.notes && /\b(client|framework|sdk)\b/i.test(r.description)) {
        item.notes='Server with additional client, framework or SDK references. See repository for scope.'
      }
      output.candidates.push(item)
    }
  }
  fs.writeFileSync(base+'longlist.yaml',yaml.dump(output,{noRefs:true,lineWidth:-1}))
  console.log(output.candidates.length,'candidates,',output.excluded.length,'excluded')
}

async function main() {
  if (!process.argv.includes('--live')) {
    render(JSON.parse(fs.readFileSync(base+'raw.json','utf8')))
    return
  }
  await searches()
  await discover()
  await pool(Object.values(raw.repos),10,inspect)
  await directories()
  if (![reference,github,...Object.keys(related)].every(key=>raw.repos[key]) ||
      !raw.repos[reference].dirs?.length) {
    throw Error('Missing required repositories or reference directories. Snapshot preserved.')
  }
  save()
  render(raw)
}
main().catch(error=>{ console.error(error.message); process.exitCode=1 })
