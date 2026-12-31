# Desktop 1.0.36

- Fix: your hero, props and monsters no longer all vanish across the map. A single sprite or prop that failed to draw used to leave the canvas offset, faded or in glow mode, which hid everything drawn after it. Each draw now restores the canvas, and missing art shows a grey placeholder instead.
- Fix: monsters no longer pop in and out on wide screens. The server now streams monsters out to 1200 px and keeps them to 2000 px, and the client keeps a monster through a missed update.
- Change: new monsters spawn 650 to 950 px away, off screen.
