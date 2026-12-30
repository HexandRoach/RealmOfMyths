#!/usr/bin/env bash
# Realm of Myths 24/7 server setup for a fresh Ubuntu or Debian machine. Run as root:
#   bash setup-vps.sh            (run it again any time to update the server)
set -e
REPO="${REPO:-https://github.com/HexandRoach/RealmOfMyths.git}"
PORT="${PORT:-8787}"
APP=/home/realm/RealmOfMyths
apt-get update -y
apt-get install -y curl git ufw
if ! command -v node >/dev/null 2>&1 || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 18 ]; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi
id realm >/dev/null 2>&1 || useradd --system --create-home --shell /usr/sbin/nologin realm
if [ -d "$APP/.git" ]; then sudo -u realm git -C "$APP" pull --ff-only; else sudo -u realm git clone --depth 1 "$REPO" "$APP"; fi
cat > /etc/systemd/system/realm-of-myths.service <<UNIT
[Unit]
Description=Realm of Myths multiplayer server
After=network-online.target
Wants=network-online.target

[Service]
User=realm
Environment=PORT=$PORT
Environment=KEYS_FILE=/home/realm/realm-keys.txt
ExecStart=/usr/bin/node $APP/server/server.js
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
UNIT
touch /home/realm/realm-keys.txt; chown realm:realm /home/realm/realm-keys.txt; chmod 600 /home/realm/realm-keys.txt
systemctl daemon-reload
systemctl enable realm-of-myths
systemctl restart realm-of-myths
ufw allow OpenSSH >/dev/null 2>&1 || true
ufw allow "$PORT"/tcp >/dev/null 2>&1 || true
ufw --force enable >/dev/null 2>&1 || true
sleep 2
echo "Server status:"; systemctl --no-pager --lines=3 status realm-of-myths || true
echo "Test from a browser:  http://<this-server-ip>:$PORT"
echo "Game address:         ws://<this-server-ip>:$PORT"
