#!/usr/bin/env bash
# Make a unique tester key. Run as root:  bash newkey.sh TesterName
set -e
F="${KEYS_FILE:-/home/realm/realm-keys.txt}"
NAME=$(echo "${1:?Usage: bash newkey.sh TesterName}" | tr -cd 'A-Za-z0-9_-')
KEY=$(head -c 12 /dev/urandom | od -An -tx1 | tr -d ' \n')
echo "$KEY $NAME" >> "$F"
echo "Key for $NAME: $KEY"
echo "Send it to them privately. To remove access, delete their line from $F (it applies the next time they connect)."
