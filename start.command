#!/bin/bash
cd "$(dirname "$0")" || exit 1
PORT="${PORT:-3456}"

if lsof -i :"$PORT" >/dev/null 2>&1; then
  echo "Content Studio is already running on http://localhost:$PORT"
  open "http://localhost:$PORT"
  exit 0
fi

(sleep 1 && open "http://localhost:$PORT") &
exec node server.js
