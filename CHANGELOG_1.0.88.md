# Game 1.0.88 - Realm recovery, first increment

- Requires the matching official-server revision 0ae94452dda8ab50fa9e18333d2a666ad9b2244f. The operator confirmed its installation and successful startup; this is not live multiplayer verification.
- Rejects stale realm generations and refreshes shared monster state through the server.
- Blocks combat while realm snapshots are stale and returns players to Nexus after prolonged synchronization loss or disconnection, rather than silently switching to solo monsters.
- Cancels map uploads when players change realms or connections.
- Retains all 34 dungeon definitions. All 24 recovery regression checks and 510 offline dungeon cases passed, with zero startup errors.
- Live multiplayer, loot correctness and real-network recovery remain unverified. Host migration, loot validation, new party controls and shared-combat visual improvements are not included.
- Updates game content in compatible desktop launchers only. It does not publish new installers/Android builds or update embedded LAN servers.
