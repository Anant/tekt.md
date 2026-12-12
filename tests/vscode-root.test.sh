#!/usr/bin/env bash
# Super-user VS Code launch flags (#86). Extracts the pure helpers from install.sh.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
snippet="$(mktemp)"
trap 'rm -f "$snippet"' EXIT

sed -n '/^# vscode-root:begin$/,/^# vscode-root:end$/p' "$root/install.sh" | sed '1d;$d' > "$snippet"
# shellcheck source=/dev/null
. "$snippet"

fail() { echo "vscode-root: $*" >&2; exit 1; }

vscode_needs_root_flags linux 0 || fail "linux root should need flags"
if vscode_needs_root_flags linux 1000; then fail "linux user should not need flags"; fi
if vscode_needs_root_flags macos 0; then fail "macos root is not the Chromium case"; fi
if vscode_needs_root_flags linux ""; then fail "blank euid should not need flags"; fi

dir="$(vscode_user_data_dir_for linux 0 "")"
[ "$dir" = "/spaces/vscode" ] || fail "unset spaces uses /spaces/vscode, got $dir"
dir="$(vscode_user_data_dir_for linux 0 "/spaces")"
[ "$dir" = "/spaces/vscode" ] || fail "/spaces stays /spaces/vscode, got $dir"
dir="$(vscode_user_data_dir_for linux 0 "/home/me/Tekt/Spaces/")"
[ "$dir" = "/home/me/Tekt/Spaces/vscode" ] || fail "TEKT_SPACES is honored, got $dir"

lines="$(vscode_root_warning_lines linux 0 "")"
printf '%s\n' "$lines" | grep -q -- '--no-sandbox' || fail "warning missing --no-sandbox"
printf '%s\n' "$lines" | grep -F -q -- "--user-data-dir '/spaces/vscode'" || fail "warning missing quoted data dir"
printf '%s\n' "$lines" | grep -q -- '/spaces/' || fail "warning missing /spaces/"
spaced="$(vscode_root_warning_lines linux 0 '/srv/Team Spaces')"
printf '%s\n' "$spaced" | grep -F -q -- "--user-data-dir '/srv/Team Spaces/vscode'" || fail "spaces in TEKT_SPACES are not quoted: $spaced"
quoted="$(vscode_root_warning_lines linux 0 "/srv/Team's Spaces")"
printf '%s\n' "$quoted" | grep -F -q -- "--user-data-dir '/srv/Team'\\''s Spaces/vscode'" || fail "quote in TEKT_SPACES is not escaped: $quoted"
[ -z "$(vscode_root_warning_lines linux 1000 "/spaces")" ] || fail "non-root warning should be empty"
[ -z "$(vscode_root_warning_lines macos 0 "/spaces")" ] || fail "macos warning should be empty"

warn() { printf 'WARN %s\n' "$*"; }
# shellcheck source=/dev/null
eval "$(sed -n '/^vscode_warn_if_root()/,/^}/p' "$root/install.sh")"
# Redirection keeps the call in this shell so the once-only flag survives.
# A command substitution would discard it.
warn_out="$(mktemp)"
trap 'rm -f "$snippet" "$warn_out"' EXIT
TEKT_VSCODE_ROOT_WARNED=0
vscode_warn_if_root linux 0 "" > "$warn_out"
grep -q 'super user' "$warn_out" || fail "wrapper did not warn"
grep -q -- '--no-sandbox' "$warn_out" || fail "wrapper missing --no-sandbox"
grep -F -q -- "--user-data-dir '/spaces/vscode'" "$warn_out" || fail "wrapper missing data dir"
: > "$warn_out"
vscode_warn_if_root linux 0 "" > "$warn_out"
[ ! -s "$warn_out" ] || fail "warning should print only once"
: > "$warn_out"
TEKT_VSCODE_ROOT_WARNED=0
vscode_warn_if_root macos 0 "/spaces" > "$warn_out"
[ ! -s "$warn_out" ] || fail "wrapper warned on macos"

grep -q 'vscode_warn_if_root' "$root/install.sh" || fail "installer never warns"
grep -q 'vscode_version_text' "$root/install.sh" || fail "version check never uses the root-safe command"
# Status and the "already installed" line must not invoke code directly.
if grep -n 'ver="$(code --version' "$root/install.sh"; then
  fail "status still runs code --version directly"
fi
if grep -n 'already installed — $(code --version' "$root/install.sh"; then
  fail "install still runs code --version directly"
fi

echo "vscode-root tests passed"
