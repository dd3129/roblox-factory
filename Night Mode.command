#!/bin/bash
# Double-click to run the Game Factory overnight with the lid closed.
# Keeps the Mac awake, opens Studio, starts the factory.
# Close this window (or press Ctrl+C) to stop: normal sleep comes back on by itself.
cd "$(dirname "$0")"
export NVM_DIR="$HOME/.nvm"; [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

echo "== Night Mode =="
if ! pmset -g batt | grep -q "AC Power"; then
  echo "!! Charger not plugged in. Plug it in, then double-click again."
  read -r -p "Press Enter to close." _
  exit 1
fi

echo "Type your Mac password (letters won't show) and press Enter:"
sudo -v || exit 1
# Keep the password remembered all night, so sleep can be turned back on at the end.
( while true; do sudo -n true; sleep 60; done ) 2>/dev/null &
KEEPALIVE=$!

restore() {
  sudo -n pmset -a disablesleep 0
  kill "$KEEPALIVE" 2>/dev/null
  echo "Normal sleep is back on."
}
trap restore EXIT
trap 'exit' INT TERM HUP

sudo pmset -a disablesleep 1
echo "Sleep is OFF. You can close the lid. Keep the laptop on a desk, not in a bag."

open -a "RobloxStudio"
(sleep 2 && open "http://localhost:4317") &
node app/server.mjs
