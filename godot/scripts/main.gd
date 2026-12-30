extends Node
# Hero select screen and entry point. Run with "-- --smoke" for the headless self-test used by CI.

var layer: CanvasLayer
var arena

func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	if "--smoke" in args:
		_smoke()
	else:
		_show_select()

func _smoke() -> void:
	print("SMOKE data: heroes=%d enemies=%d dungeons=%d skins=%d sheets=%d sprites=%d items=%d tiles=%d" % [
		Data.game.get("heroes", []).size(), Data.game.get("enemies", []).size(),
		Data.game.get("dungeons", []).size(), Data.game.get("skins", {}).size(),
		Data.hero_sheets.size(), Data.sprites.size(), Data.items.size(), Data.tiles.size()])
	var heroes: Array = Data.game.get("heroes", [])
	if heroes.is_empty():
		print("SMOKE_FAIL no heroes")
		get_tree().quit(1)
		return
	_start(heroes[0], "default", true)

func _show_select() -> void:
	layer = CanvasLayer.new()
	add_child(layer)
	var bg := ColorRect.new()
	bg.color = Color(0.07, 0.05, 0.1)
	bg.set_anchors_preset(Control.PRESET_FULL_RECT)
	layer.add_child(bg)
	var title := Label.new()
	title.text = "REALM OF MYTHS"
	title.add_theme_font_size_override("font_size", 28)
	title.add_theme_color_override("font_color", Color(1, 0.82, 0.2))
	title.position = Vector2(20, 8)
	layer.add_child(title)
	var sub := Label.new()
	sub.text = "Choose your hero   (WASD move, mouse aim + shoot, Space ability)"
	sub.position = Vector2(22, 42)
	layer.add_child(sub)
	var scroll := ScrollContainer.new()
	scroll.set_anchors_preset(Control.PRESET_FULL_RECT)
	scroll.offset_top = 68
	scroll.offset_left = 12
	scroll.offset_right = -12
	scroll.offset_bottom = -8
	layer.add_child(scroll)
	var grid := GridContainer.new()
	grid.columns = 6
	grid.add_theme_constant_override("h_separation", 6)
	grid.add_theme_constant_override("v_separation", 6)
	scroll.add_child(grid)
	for h in Data.game.get("heroes", []):
		var b := Button.new()
		b.custom_minimum_size = Vector2(98, 74)
		b.text = str(h["n"])
		var ic := Data.hero_icon(str(h["id"]))
		if ic != null:
			b.icon = ic
		b.icon_alignment = HORIZONTAL_ALIGNMENT_CENTER
		b.vertical_icon_alignment = VERTICAL_ALIGNMENT_TOP
		b.tooltip_text = "%s - %s" % [str(h["n"]), str(h["role"])]
		b.pressed.connect(_on_pick.bind(h))
		grid.add_child(b)

func _on_pick(h: Dictionary) -> void:
	_start(h, "default", false)

func _start(h: Dictionary, variant: String, smoke: bool) -> void:
	if layer != null:
		layer.queue_free()
		layer = null
	if arena != null:
		arena.queue_free()
	arena = preload("res://scripts/arena.gd").new()
	add_child(arena)
	arena.setup(h, variant, smoke)
	arena.finished.connect(_on_arena_finished)

func _on_arena_finished() -> void:
	if arena != null:
		arena.queue_free()
		arena = null
	_show_select()
