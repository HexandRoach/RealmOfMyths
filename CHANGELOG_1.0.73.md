# Game 1.0.73

- Monsters in the shared realm can no longer walk through walls unless they are ghost-like (names containing wraith, ghost, phantom, spectre, spirit, banshee, wisp, shade, haunt, poltergeist, revenant or apparition, or flagged as ghosts). A monster that would step into a wall slides along it or stops. (Needs the server update.) Offline monsters are not changed yet.
- Performance readout for testing: press F3 (or hold Select/View and press the right stick on a controller) to show FPS, frame time, update and draw time, and monster and effect counts. Press F4 for a 10-second summary. Off by default.
- Server health log: every minute while players are online, one line with players, CPU, timer delay, memory and data sent per second. Read it with: journalctl -u realm-of-myths | grep stats
