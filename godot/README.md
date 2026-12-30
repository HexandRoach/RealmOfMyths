# Realm of Myths - Godot version

Godot 4.8 port of the browser game. Work in progress: this first slice has hero select (all 23 heroes with their art),
a walk/aim/shoot/ability arena with enemies, and PC + touch controls.

## Art and data
The browser version draws its art in code, so the Godot project does not store it. Generate it with:

    pip install playwright && playwright install chromium
    python tools/export_assets.py assets/www godot

That writes `godot/assets/` (hero sheets for every skin, enemy and boss sprites, item icons, tiles) and `godot/data/`
(heroes, enemies, dungeons, skins, sets, quests). GitHub Actions does this automatically before every build.

## Build
Actions > "Godot builds" > Run workflow. It runs a headless smoke test, then exports Linux, Windows and Android.

## Run locally
Open the `godot/` folder in Godot 4.8 after generating the art and data.
