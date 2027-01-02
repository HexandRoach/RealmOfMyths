# Game 1.0.87 - Early shared-dungeon rollout

- Matching official-server code: 61acc37759703393941ef11b7e562a2401254d7d. Server installation and startup were confirmed through the operator's console output.
- Introduces server-confirmed shared portal identity, dungeon type, grade, seed and instance assignment, plus late-join encounter snapshots and defeated-enemy tracking.
- Adds synchronization for arena progression, gates, hazards, miniboss variants and projectile flags.
- Retains all 34 dungeon definitions, including the Unmade King's special-entry route.
- The modified game's 510 offline dungeon checks passed. These checks mock networking and player damage; full live multiplayer and loot correctness are not verified.
- Known limitations: dungeon AI remains client-hosted; host departure ends the encounter rather than migrating it; realm recovery remains unfinished. Online dungeon entry requires a matching server.
- This release updates game content through compatible installed desktop launchers. It does not update their embedded LAN servers or publish new installers/Android builds.
