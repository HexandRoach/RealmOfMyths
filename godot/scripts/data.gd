extends Node
# Loads the data exported from the browser version (res://data/*.json) and caches textures.

var game: Dictionary = {}
var hero_sheets: Dictionary = {}
var sprites: Dictionary = {}
var items: Dictionary = {}
var tiles: Array = []
var _tex_cache: Dictionary = {}

func _ready() -> void:
	game = _load_json("res://data/game.json")
	hero_sheets = _load_json("res://data/hero_sheets.json")
	sprites = _load_json("res://data/sprites.json")
	items = _load_json("res://data/items.json")
	var t = _load_json("res://data/tiles.json")
	if t is Array:
		tiles = t
	_setup_input()

func _load_json(path: String):
	var f := FileAccess.open(path, FileAccess.READ)
	if f == null:
		push_error("Missing data file: " + path)
		return {}
	var parsed = JSON.parse_string(f.get_as_text())
	if parsed == null:
		push_error("Bad JSON: " + path)
		return {}
	return parsed

func tex(path: String) -> Texture2D:
	if _tex_cache.has(path):
		return _tex_cache[path]
	var t: Texture2D = null
	if ResourceLoader.exists(path):
		t = load(path) as Texture2D
	else:
		push_warning("Missing texture: " + path)
	_tex_cache[path] = t
	return t

func hero_tex(id: String, variant: String = "default") -> Texture2D:
	return tex("res://assets/heroes/%s_%s.png" % [id, variant])

func hero_icon(id: String) -> Texture2D:
	var sheet := hero_tex(id)
	if sheet == null:
		return null
	var meta: Dictionary = hero_sheets.get("%s_default" % id, {})
	var at := AtlasTexture.new()
	at.atlas = sheet
	at.region = Rect2(0, 0, float(meta.get("cw", 34)), float(meta.get("ch", 24)))
	return at

func sprite_tex(key: String) -> Texture2D:
	var e = sprites.get(key)
	if e == null:
		return null
	return tex("res://assets/sprites/%s.png" % str(e["file"]))

func item_tex(key: String) -> Texture2D:
	return tex("res://assets/items/%s.png" % key)

func tile_textures(world: String) -> Dictionary:
	var out: Dictionary = {}
	for t in tiles:
		if str(t["world"]) != world:
			continue
		var b := int(t["bio"])
		if not out.has(b):
			out[b] = []
		var tx := tex("res://assets/tiles/%s.png" % str(t["file"]))
		if tx != null:
			out[b].append(tx)
	return out

func _key(code: Key) -> InputEventKey:
	var e := InputEventKey.new()
	e.physical_keycode = code
	return e

func _mouse(btn: MouseButton) -> InputEventMouseButton:
	var e := InputEventMouseButton.new()
	e.button_index = btn
	return e

func _add_action(action: String, events: Array) -> void:
	if not InputMap.has_action(action):
		InputMap.add_action(action)
	for e in events:
		InputMap.action_add_event(action, e)

func _setup_input() -> void:
	_add_action("move_left", [_key(KEY_A), _key(KEY_LEFT)])
	_add_action("move_right", [_key(KEY_D), _key(KEY_RIGHT)])
	_add_action("move_up", [_key(KEY_W), _key(KEY_UP)])
	_add_action("move_down", [_key(KEY_S), _key(KEY_DOWN)])
	_add_action("shoot", [_mouse(MOUSE_BUTTON_LEFT)])
	_add_action("ability", [_key(KEY_SPACE), _mouse(MOUSE_BUTTON_RIGHT)])
	_add_action("potion", [_key(KEY_H)])
	_add_action("inventory", [_key(KEY_I)])
	_add_action("loot", [_key(KEY_E)])
	_add_action("drop", [_key(KEY_X)])
	_add_action("menu", [_key(KEY_ESCAPE)])
