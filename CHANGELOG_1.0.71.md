# Game 1.0.71

- Testers no longer see SYNC error messages. Keeping local-only monsters out of the shared realm is now done quietly: the game stops them being created while you are online (and sweeps out any that slip through before the next frame is drawn), with no message and nothing vanishing in front of players. Local monsters still appear in offline mode.
- One potion system: the game had two separate Spirit (Mana) potion counts, one in the potion bar and one in the inventory tray and right-side buttons, which is why they disagreed (for example x0 and x6). Spirit potions are now counted in one place (saved with your hero, up to 8, same as Health), and the G key, the right-side Spirit button and the inventory tray all agree. Spirit potions from the older count are added to the new one.
- The two bottle pictures beside the toolbar are gone. The right-side buttons and the inventory tray show your potions instead, and the Spirit button now shows G (B on a controller).
- The unseen-shooter shadow is now a faint shadow only, with no question mark and no error.
