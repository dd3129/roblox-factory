#!/bin/bash
# Double-click to start the Game Factory dashboard.
cd "$(dirname "$0")"
export NVM_DIR="$HOME/.nvm"; [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
(sleep 1.5 && open "http://localhost:4317") &
node app/server.mjs
