extends Control
# Heads-up display: bars, hero name, kills, touch stick hints.

var arena

func _process(_delta: float) -> void:
	queue_redraw()

func _draw() -> void:
	if arena == null:
		return
	var f := ThemeDB.fallback_font
	draw_rect(Rect2(8, 8, 154, 14), Color(0, 0, 0, 0.7))
	draw_rect(Rect2(10, 10, 150.0 * clampf(arena.hp / arena.max_hp, 0.0, 1.0), 10), Color(0.85, 0.15, 0.15))
	draw_string(f, Vector2(14, 19), "%d / %d" % [int(arena.hp), int(arena.max_hp)], HORIZONTAL_ALIGNMENT_LEFT, -1, 10, Color.WHITE)
	draw_rect(Rect2(8, 26, 154, 12), Color(0, 0, 0, 0.7))
	draw_rect(Rect2(10, 28, 150.0 * clampf(arena.mp / arena.max_mp, 0.0, 1.0), 8), Color(0.2, 0.4, 1.0))
	draw_string(f, Vector2(8, 52), "%s   kills %d" % [str(arena.hero.get("n", "")), arena.kills], HORIZONTAL_ALIGNMENT_LEFT, -1, 12, Color(1, 0.85, 0.3))
	draw_string(f, Vector2(8, 66), "%d FPS" % Engine.get_frames_per_second(), HORIZONTAL_ALIGNMENT_LEFT, -1, 10, Color(0.5, 1, 0.5))
	var vs := get_viewport_rect().size
	draw_string(f, Vector2(vs.x * 0.5, vs.y - 8), "WASD move  |  mouse aim, click shoot  |  Space / right-click ability", HORIZONTAL_ALIGNMENT_CENTER, -1, 9, Color(0.7, 0.7, 0.8))
	if arena.touch_move_id != -1:
		draw_circle(arena.touch_move_origin, 28.0, Color(1, 1, 1, 0.12))
	if arena.dead_timer >= 0.0:
		draw_string(f, Vector2(vs.x * 0.5, vs.y * 0.5), "YOU DIED", HORIZONTAL_ALIGNMENT_CENTER, -1, 32, Color(1, 0.2, 0.2))
