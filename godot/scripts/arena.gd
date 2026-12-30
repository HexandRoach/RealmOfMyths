extends Node2D
# First playable slice: walk, aim, shoot, ability, enemies, loot-free arena. Uses the exported art and data.

signal finished

const TS := 16
const WORLD := 96

var hero: Dictionary = {}
var hero_id := ""
var sheet: Texture2D
var cw := 34
var ch := 24
var pos := Vector2(WORLD * TS / 2.0, WORLD * TS / 2.0)
var facing := 1
var dir_row := 0
var moving := false
var hp := 100.0
var mp := 100.0
var max_hp := 100.0
var max_mp := 100.0
var shoot_cd := 0.0
var ability_cd := 0.0
var bullets: Array = []
var ebullets: Array = []
var enemies: Array = []
var floaters: Array = []
var kills := 0
var t := 0.0
var frames := 0
var smoke := false
var dead_timer := -1.0
var cam: Camera2D
var hud
var rng := RandomNumberGenerator.new()
var tile_groups: Array = []
var tile_map := PackedInt32Array()
var tile_var := PackedInt32Array()
var using_touch := false
var touch_move_id := -1
var touch_aim_id := -1
var touch_move_origin := Vector2.ZERO
var touch_aim_origin := Vector2.ZERO
var stick_move := Vector2.ZERO
var stick_aim := Vector2.ZERO
var enemy_defs: Array = []

func setup(h: Dictionary, variant: String = "default", is_smoke: bool = false) -> void:
	hero = h
	hero_id = str(h.get("id", ""))
	smoke = is_smoke
	rng.randomize()
	sheet = Data.hero_tex(hero_id, variant)
	var meta: Dictionary = Data.hero_sheets.get("%s_%s" % [hero_id, variant], {})
	cw = int(meta.get("cw", 34))
	ch = int(meta.get("ch", 24))
	max_hp = maxf(60.0, float(h.get("hp", 100)) / 2.0)
	hp = max_hp
	max_mp = 100.0
	mp = max_mp
	cam = Camera2D.new()
	cam.zoom = Vector2(2, 2)
	add_child(cam)
	cam.make_current()
	_build_tiles()
	for e in Data.game.get("enemies", []):
		if int(e.get("t", 9)) <= 1 and int(e.get("hp", 0)) > 0:
			enemy_defs.append(e)
	if enemy_defs.is_empty():
		enemy_defs = Data.game.get("enemies", [])
	var layer := CanvasLayer.new()
	add_child(layer)
	hud = preload("res://scripts/hud.gd").new()
	hud.arena = self
	hud.set_anchors_preset(Control.PRESET_FULL_RECT)
	layer.add_child(hud)
	for i in 14:
		_spawn_enemy()

func _build_tiles() -> void:
	var groups: Dictionary = Data.tile_textures("realm")
	var keys: Array = groups.keys()
	keys.sort()
	for k in keys:
		if groups[k].size() > 0:
			tile_groups.append(groups[k])
	if tile_groups.is_empty():
		return
	var noise := FastNoiseLite.new()
	noise.seed = rng.randi()
	noise.frequency = 0.04
	tile_map.resize(WORLD * WORLD)
	tile_var.resize(WORLD * WORLD)
	var use := mini(tile_groups.size(), 4)
	for y in WORLD:
		for x in WORLD:
			var n := (noise.get_noise_2d(x, y) + 1.0) * 0.5
			var g := clampi(int(n * use), 0, use - 1)
			tile_map[y * WORLD + x] = g
			tile_var[y * WORLD + x] = rng.randi() % 64

func _spawn_enemy() -> void:
	if enemy_defs.is_empty():
		return
	var d: Dictionary = enemy_defs[rng.randi() % enemy_defs.size()]
	var a := rng.randf() * TAU
	var r := 160.0 + rng.randf() * 140.0
	var p := pos + Vector2(cos(a), sin(a)) * r
	p.x = clampf(p.x, 24.0, WORLD * TS - 24.0)
	p.y = clampf(p.y, 24.0, WORLD * TS - 24.0)
	enemies.append({
		"def": d, "p": p, "hp": float(d.get("hp", 30)), "mx": float(d.get("hp", 30)),
		"cd": rng.randf() * 2.0, "wander": Vector2.ZERO, "wt": 0.0, "flash": 0.0
	})

func _aim_dir() -> Vector2:
	if smoke:
		var best := 1e9
		var dir := Vector2.RIGHT
		for e in enemies:
			var d: float = pos.distance_to(e["p"])
			if d < best:
				best = d
				dir = (e["p"] - pos).normalized()
		return dir
	if using_touch:
		return stick_aim.normalized() if stick_aim.length() > 0.2 else Vector2(facing, 0)
	return (get_global_mouse_position() - pos).normalized()

func _wants_shoot() -> bool:
	if smoke:
		return true
	if using_touch:
		return stick_aim.length() > 0.2
	return Input.is_action_pressed("shoot")

func _process(delta: float) -> void:
	frames += 1
	t += delta
	if dead_timer >= 0.0:
		dead_timer -= delta
		if dead_timer < 0.0:
			finished.emit()
		queue_redraw()
		return
	var mv := Input.get_vector("move_left", "move_right", "move_up", "move_down")
	if using_touch:
		mv = stick_move
	if smoke:
		mv = Vector2(cos(t * 1.3), sin(t * 0.9)) * 0.6
	moving = mv.length() > 0.1
	var speed := 70.0 + 22.0 * float(hero.get("spd", 1.0))
	pos += mv * speed * delta
	pos.x = clampf(pos.x, 8.0, WORLD * TS - 8.0)
	pos.y = clampf(pos.y, 8.0, WORLD * TS - 8.0)
	var aim := _aim_dir()
	if absf(aim.x) > 0.1:
		facing = 1 if aim.x > 0.0 else -1
	if absf(aim.y) > absf(aim.x) * 1.2:
		dir_row = 0 if aim.y > 0.0 else 2
	else:
		dir_row = 1
	shoot_cd -= delta
	ability_cd -= delta
	mp = minf(max_mp, mp + 8.0 * delta)
	hp = minf(max_hp, hp + 1.5 * delta)
	var shooting := _wants_shoot()
	if shooting and shoot_cd <= 0.0:
		_fire(aim)
		shoot_cd = 1.0 / maxf(0.5, float(hero.get("rate", 2.0)))
	if (Input.is_action_just_pressed("ability") or (smoke and frames % 50 == 0)) and ability_cd <= 0.0:
		_ability(aim)
	_update_bullets(delta)
	_update_enemies(delta)
	for f in floaters:
		f["t"] -= delta
		f["p"] += Vector2(0, -18) * delta
	floaters = floaters.filter(func(f): return f["t"] > 0.0)
	while enemies.size() < 14:
		_spawn_enemy()
	cam.position = pos
	if hp <= 0.0:
		dead_timer = 2.5
	if smoke and frames >= 150:
		print("SMOKE_OK frames=%d kills=%d enemies=%d bullets=%d" % [frames, kills, enemies.size(), bullets.size()])
		get_tree().quit(0)
	queue_redraw()

func _fire(aim: Vector2) -> void:
	var sh: Dictionary = hero.get("sh", {})
	var n := int(sh.get("n", 1))
	var sp := float(sh.get("sp", 0.0))
	var base := aim.angle()
	var col := Color.from_string(str(sh.get("col", "#ffffff")), Color.WHITE)
	for i in n:
		var a := base + (float(i) - float(n - 1) * 0.5) * sp
		bullets.append({
			"p": pos + Vector2(cos(a), sin(a)) * 6.0, "v": Vector2(cos(a), sin(a)) * float(sh.get("v", 240.0)),
			"life": float(sh.get("rg", 90.0)) / maxf(1.0, float(sh.get("v", 240.0))), "col": col,
			"sz": float(sh.get("sz", 3.0)), "pi": int(sh.get("pi", 0)) > 0, "dmg": float(hero.get("dmg", 30)), "hit": []
		})

func _ability(aim: Vector2) -> void:
	var ab: Dictionary = hero.get("ab", {})
	var cost := float(ab.get("mp", 20))
	if mp < cost:
		return
	mp -= cost
	ability_cd = 0.4
	if str(ab.get("k", "")) == "dash":
		pos += aim * 60.0
		return
	for i in 14:
		var a := float(i) / 14.0 * TAU
		bullets.append({
			"p": pos, "v": Vector2(cos(a), sin(a)) * 170.0, "life": 0.5, "col": Color(1, 0.9, 0.4),
			"sz": 3.0, "pi": true, "dmg": float(hero.get("dmg", 30)) * 1.4, "hit": []
		})

func _update_bullets(delta: float) -> void:
	for b in bullets:
		b["p"] += b["v"] * delta
		b["life"] -= delta
		if b["life"] <= 0.0:
			continue
		for e in enemies:
			if e["hp"] <= 0.0 or e in b["hit"]:
				continue
			var r: float = float(e["def"].get("r", 6)) + 3.0
			if b["p"].distance_to(e["p"]) < r:
				e["hp"] -= b["dmg"]
				e["flash"] = 0.08
				floaters.append({"p": e["p"] + Vector2(0, -10), "t": 0.6, "s": str(int(b["dmg"])), "c": Color.WHITE})
				if b["pi"]:
					b["hit"].append(e)
				else:
					b["life"] = 0.0
					break
	bullets = bullets.filter(func(b): return b["life"] > 0.0)
	for b in ebullets:
		b["p"] += b["v"] * delta
		b["life"] -= delta
		if b["life"] > 0.0 and b["p"].distance_to(pos) < 7.0:
			hp -= b["dmg"] * 0.5
			b["life"] = 0.0
			floaters.append({"p": pos + Vector2(0, -12), "t": 0.6, "s": str(int(b["dmg"] * 0.5)), "c": Color(1, 0.3, 0.3)})
	ebullets = ebullets.filter(func(b): return b["life"] > 0.0)

func _update_enemies(delta: float) -> void:
	for e in enemies:
		var d: Dictionary = e["def"]
		var dist: float = pos.distance_to(e["p"])
		var spd := float(d.get("spd", 30))
		e["flash"] = maxf(0.0, e["flash"] - delta)
		if dist < 230.0:
			e["p"] += (pos - e["p"]).normalized() * spd * 0.8 * delta
			if str(d.get("atk", "none")) != "none":
				e["cd"] -= delta
				if e["cd"] <= 0.0 and dist < 200.0:
					e["cd"] = 1.4
					var a: float = (pos - e["p"]).angle()
					ebullets.append({"p": e["p"], "v": Vector2(cos(a), sin(a)) * 100.0, "life": 2.5, "dmg": float(d.get("dmg", 8))})
		else:
			e["wt"] -= delta
			if e["wt"] <= 0.0:
				e["wt"] = 1.0 + rng.randf() * 2.0
				e["wander"] = Vector2.from_angle(rng.randf() * TAU) * spd * 0.4
			e["p"] += e["wander"] * delta
		if dist < float(d.get("r", 6)) + 5.0:
			hp -= float(d.get("dmg", 8)) * 0.4 * delta
	for e in enemies:
		if e["hp"] <= 0.0:
			kills += 1
			mp = minf(max_mp, mp + 4.0)
	enemies = enemies.filter(func(e): return e["hp"] > 0.0)

func _draw_sprite(tex: Texture2D, region: Rect2, foot: Vector2, flip: bool, mod: Color = Color.WHITE) -> void:
	var w := region.size.x
	var h := region.size.y
	var r := Rect2(foot.x - w * 0.5, foot.y - h, w, h)
	if flip:
		draw_texture_rect_region(tex, Rect2(r.position.x + w, r.position.y, -w, h), region, mod)
	else:
		draw_texture_rect_region(tex, r, region, mod)

func _draw() -> void:
	var half := get_viewport_rect().size * 0.5 / cam.zoom.x if cam != null else Vector2(320, 180)
	var x0 := maxi(0, int((pos.x - half.x) / TS) - 1)
	var x1 := mini(WORLD - 1, int((pos.x + half.x) / TS) + 1)
	var y0 := maxi(0, int((pos.y - half.y) / TS) - 1)
	var y1 := mini(WORLD - 1, int((pos.y + half.y) / TS) + 1)
	if tile_groups.is_empty():
		draw_rect(Rect2(0, 0, WORLD * TS, WORLD * TS), Color(0.15, 0.3, 0.15))
	else:
		for y in range(y0, y1 + 1):
			for x in range(x0, x1 + 1):
				var g: Array = tile_groups[tile_map[y * WORLD + x]]
				var tx: Texture2D = g[tile_var[y * WORLD + x] % g.size()]
				draw_texture(tx, Vector2(x * TS, y * TS))
	var items: Array = []
	for e in enemies:
		items.append({"y": e["p"].y, "e": e})
	items.append({"y": pos.y, "e": null})
	items.sort_custom(func(a, b): return a["y"] < b["y"])
	for it in items:
		if it["e"] == null:
			_draw_player()
		else:
			_draw_enemy(it["e"])
	for b in bullets:
		draw_circle(b["p"], b["sz"], b["col"])
		draw_circle(b["p"], b["sz"] * 0.45, Color.WHITE)
	for b in ebullets:
		draw_circle(b["p"], 3.0, Color(1, 0.35, 0.2))
	for f in floaters:
		draw_string(ThemeDB.fallback_font, f["p"], f["s"], HORIZONTAL_ALIGNMENT_CENTER, -1, 8, f["c"])

func _draw_player() -> void:
	draw_ellipse_shadow(pos + Vector2(0, 4), 8.0)
	if sheet == null:
		draw_rect(Rect2(pos - Vector2(6, 12), Vector2(12, 14)), Color(0.9, 0.8, 0.2))
		return
	var fr := (int(t * 8.0) % 3) if moving else 0
	var col := fr + (3 if shoot_cd > 0.0 and shoot_cd < 0.1 else 0)
	var region := Rect2(col * cw, dir_row * ch, cw, ch)
	var bob := -1.0 if moving and fmod(t * 14.0, 2.0) > 1.0 else 0.0
	_draw_sprite(sheet, region, pos + Vector2(0, 4 + bob), facing < 0 and dir_row == 1)

func _draw_enemy(e: Dictionary) -> void:
	var d: Dictionary = e["def"]
	var p: Vector2 = e["p"]
	draw_ellipse_shadow(p + Vector2(0, 3), 7.0 * float(d.get("k", 1.0)))
	var tx := Data.sprite_tex(str(d.get("id", "")))
	var k := float(d.get("k", 1.0))
	if tx == null:
		draw_circle(p, 6.0, Color(0.8, 0.2, 0.2))
	else:
		var size := tx.get_size() * k
		var rect := Rect2(p.x - size.x * 0.5, p.y + 3.0 - size.y, size.x, size.y)
		var flip := pos.x < p.x
		var mod := Color(2, 2, 2) if e["flash"] > 0.0 else Color.WHITE
		if flip:
			rect = Rect2(rect.position.x + rect.size.x, rect.position.y, -rect.size.x, rect.size.y)
		draw_texture_rect(tx, rect, false, mod)
	var w := 16.0
	draw_rect(Rect2(p.x - w * 0.5, p.y + 5, w, 2), Color(0.25, 0, 0))
	draw_rect(Rect2(p.x - w * 0.5, p.y + 5, w * clampf(e["hp"] / e["mx"], 0.0, 1.0), 2), Color(0.2, 0.85, 0.2))

func draw_ellipse_shadow(c: Vector2, r: float) -> void:
	draw_set_transform(c, 0.0, Vector2(1.0, 0.4))
	draw_circle(Vector2.ZERO, r, Color(0, 0, 0, 0.35))
	draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)

func _input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		using_touch = true
		var vs := get_viewport().get_visible_rect().size
		if event.pressed:
			if event.position.x < vs.x * 0.5 and touch_move_id == -1:
				touch_move_id = event.index
				touch_move_origin = event.position
			elif event.position.x >= vs.x * 0.5 and touch_aim_id == -1:
				touch_aim_id = event.index
				touch_aim_origin = event.position
		else:
			if event.index == touch_move_id:
				touch_move_id = -1
				stick_move = Vector2.ZERO
			if event.index == touch_aim_id:
				touch_aim_id = -1
				stick_aim = Vector2.ZERO
	elif event is InputEventScreenDrag:
		if event.index == touch_move_id:
			stick_move = ((event.position - touch_move_origin) / 60.0).limit_length(1.0)
		elif event.index == touch_aim_id:
			stick_aim = ((event.position - touch_aim_origin) / 60.0).limit_length(1.0)
