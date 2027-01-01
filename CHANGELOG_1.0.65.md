# Game 1.0.65

- Fix: 1.0.64 stopped loading the input-mode script because the game already had an INPM object that cannot be written to. Because of that the touch buttons (the blue Mana circle with its letter, and the others) stayed on screen and the error appeared at the bottom of the screen. The script now works alongside the existing object.
- Fix: Frostwolf, Bog Witch, Wisp and Cinderbat no longer throw a drawing error every frame. Frostwolf and Bog Witch had no art, so they now borrow a similar creature's art in their own colours until proper art is made; Wisp and Cinderbat no longer fail on the hit-flash frame.
