# Running the official 24/7 server

1. Rent a small Linux server (Ubuntu or Debian, about 1 GB of memory is enough for a few friends).
2. Log in as root, `git clone https://github.com/HexandRoach/RealmOfMyths.git`, then run `bash RealmOfMyths/server/deploy/setup-vps.sh`.
   The script installs Node.js, downloads the game, starts the server as a service that restarts if it crashes or the machine reboots, and opens the port.
3. Open `http://<server-ip>:8787` in a browser. It should say "Realm of Myths server online: 0 players".
4. Put the address in `assets/www/online.js` (the `OFFICIAL.addr` line, for example `ws://203.0.113.5:8787`), then release a game update.
   After that, PLAY ONLINE on the title screen joins that server automatically and reconnects if the connection drops.
5. To update the server later, log in and run `bash RealmOfMyths/server/deploy/setup-vps.sh` again.

Notes
- The connection is `ws://` (not encrypted). A domain name plus a certificate is needed for `wss://`.
- The server keeps players' characters on their own devices; it does not store accounts.
