# Game 1.0.75

- Fixed the error "Cannot set properties of undefined (setting 'home')" in ai.js, and the game freezing for a moment (including your projectiles stopping and then shooting). It was caused by my 1.0.71 change that stopped local monsters being created online; that change broke the monster spawner. Local-only monsters are now swept out before the frame is drawn instead, and the old local Titan beacon and local champions are cleared so the Titan arrow only points at real server Titans.
- Titans are visible again. Server Titans now always get their own picture (Ymir, Surtr, Apophis, Cronus, Tiamat).
- New in the Nexus: Party Board (post and find groups, invite from the board), Mailbox (preset messages to online players and friends), Herald (online top ten heroes), Duel Arena (friendly duels, nobody loses anything), and a Training Master with four target dummies in the Training Grounds that measure your damage per second. (Needs the server update for the online parts.)
