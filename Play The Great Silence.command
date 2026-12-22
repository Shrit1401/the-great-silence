#!/bin/zsh -l
cd "$(dirname "$0")" || exit 1
command -v node >/dev/null || export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
command -v node >/dev/null || { echo "This needs Node.js. Install it from https://nodejs.org and try again."; read -r; exit 1; }
node server.mjs || read -r
