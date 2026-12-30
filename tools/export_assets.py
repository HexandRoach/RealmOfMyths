#!/usr/bin/env python3
"""Exports art and data from the browser version of Realm of Myths into the Godot project.
Usage: python tools/export_assets.py [www_dir] [godot_dir]
Needs: pip install playwright && playwright install chromium"""
import sys, os, json, base64, threading, http.server, socketserver, functools
from playwright.sync_api import sync_playwright
WWW = sys.argv[1] if len(sys.argv) > 1 else 'assets/www'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'godot'
os.makedirs(OUT + '/assets/heroes', exist_ok=True)
os.makedirs(OUT + '/assets/sprites', exist_ok=True)
os.makedirs(OUT + '/assets/items', exist_ok=True)
os.makedirs(OUT + '/assets/tiles', exist_ok=True)
os.makedirs(OUT + '/data', exist_ok=True)

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
H = functools.partial(Q, directory=WWW)
srv = socketserver.TCPServer(('127.0.0.1', 0), H)
port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

def save_png(path, url):
    with open(path, 'wb') as f:
        f.write(base64.b64decode(url.split(',', 1)[1]))

JS_DATA = """() => {
  const clean = o => JSON.parse(JSON.stringify(o, (k, v) => typeof v === 'function' ? undefined : v));
  const o = {};
  o.heroes = clean(CL);
  o.enemies = clean(EN);
  o.dungeons = clean(DUN);
  o.skins = clean(SKB);
  o.sets = clean(SETD);
  o.tierColors = clean(TC);
  o.slots = clean(SLOT);
  o.weaponNames = clean(typeof WN !== 'undefined' ? WN : []);
  o.armorNames = clean(typeof AN !== 'undefined' ? AN : []);
  o.abilityNames = clean(typeof BN !== 'undefined' ? BN : []);
  o.stats = clean(typeof STATS !== 'undefined' ? STATS : []);
  o.quests = clean(typeof QS !== 'undefined' ? QS : []);
  o.heroWeapon = clean(typeof HWT !== 'undefined' ? HWT : {});
  o.colors = clean(COL);
  o.tileSize = TS;
  return o;
}"""

JS_HEROES = """async () => {
  const out = [];
  const dirs = ['down', 'side', 'up'];
  for (const c of CL) {
    const variants = [{ key: 'default', eq: {} }].concat((SKB[c.id] || []).map((s, i) => ({ key: 'skin' + i, eq: { sk: s.id } })));
    for (const v of variants) {
      const old = save.cos.eq[c.id];
      save.cos.eq[c.id] = v.eq;
      for (const k in SP) if (k.startsWith(c.id)) delete SP[k];
      for (const k in FL) if (k.startsWith(c.id)) delete FL[k];
      const cells = [];
      let cw = 0, ch = 0;
      for (let di = 0; di < 3; di++) for (let at = 0; at < 2; at++) for (let fr = 0; fr < 3; fr++) {
        const cv = S(c.id, fr, dirs[di], at);
        cells.push({ cv, di, at, fr });
        cw = Math.max(cw, cv.width); ch = Math.max(ch, cv.height);
      }
      const sheet = document.createElement('canvas');
      sheet.width = cw * 6; sheet.height = ch * 3;
      const g = sheet.getContext('2d');
      for (const q of cells) g.drawImage(q.cv, q.fr * cw + q.at * 3 * cw + Math.floor((cw - q.cv.width) / 2), q.di * ch + (ch - q.cv.height));
      out.push({ id: c.id, variant: v.key, cw, ch, url: sheet.toDataURL() });
      if (old === undefined) delete save.cos.eq[c.id]; else save.cos.eq[c.id] = old;
    }
  }
  return out;
}"""

JS_SPRITES = """() => {
  const out = [];
  for (const k in SP) { const c = SP[k]; if (c && c.width) out.push({ key: k, w: c.width, h: c.height, url: c.toDataURL(), flash: FL[k] && FL[k].width ? FL[k].toDataURL() : null }); }
  return out;
}"""

JS_ITEMS = """() => {
  const out = [];
  const tiers = [1,2,3,4,5,6,7,8];
  const add = (key, it) => { try { const c = itemIcon(it); out.push({ key, w: c.width, h: c.height, url: c.toDataURL() }); } catch (e) {} };
  const wts = new Set(Object.keys(WN)), ats = new Set(), aks = new Set();
  for (const c of CL) { try { const q = ctypes(c.id); wts.add(q[0]); ats.add(q[1]); aks.add(q[2]); } catch (e) {} }
  for (const t of tiers) {
    for (const w of wts) add('weapon_' + w + '_t' + t, { slot: 'weapon', tier: t, wt: w });
    for (const a of ats) add('armor_' + a + '_t' + t, { slot: 'armor', tier: t, at: a });
    for (const b of aks) add('ability_' + b + '_t' + t, { slot: 'ability', tier: t, ak: b });
    add('ring_t' + t, { slot: 'ring', tier: t });
  }
  for (const c of ['brown', 'purple', 'blue', 'white', 'pink']) { try { const s = SP['bag_' + c]; if (s) out.push({ key: 'bag_' + c, w: s.width, h: s.height, url: s.toDataURL() }); } catch (e) {} }
  return out;
}"""

JS_TILES = """async () => {
  const res = [];
  const sample = (worldName) => {
    const seen = {};
    const arr = [];
    const n = GW * GW;
    for (let i = 0; i < n; i += 37) {
      const b = bio[i];
      if (typeof PATH !== 'undefined' && PATH[i]) continue;
      seen[b] = seen[b] || [];
      if (seen[b].length < 6) { seen[b].push(i); arr.push({ b, i }); }
    }
    return arr;
  };
  const grab = (tx, ty, i) => {
    ctx.setTransform(1, 0, 0, 1, -tx * TS, -ty * TS);
    ctx.fillStyle = '#ff00ff'; ctx.fillRect(tx * TS - 1, ty * TS - 1, TS + 2, TS + 2);
    const list = [];
    drawTile(tx, ty, i, list);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const d = ctx.getImageData(0, 0, TS, TS);
    const c = document.createElement('canvas'); c.width = TS; c.height = TS;
    c.getContext('2d').putImageData(d, 0, 0);
    return c.toDataURL();
  };
  start(CL[0]);
  enterNexus();
  for (const q of sample('nexus')) res.push({ world: 'nexus', bio: q.b, n: res.length, url: grab(q.i % GW, (q.i / GW) | 0, q.i) });
  enterRealm();
  for (const q of sample('realm')) res.push({ world: 'realm', bio: q.b, n: res.length, url: grab(q.i % GW, (q.i / GW) | 0, q.i) });
  return res;
}"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 960, 'height': 540})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:%d/index.html' % port)
    pg.wait_for_function("typeof BW!=='undefined' && BW.ready", timeout=60000)
    pg.wait_for_timeout(1500)
    data = pg.evaluate(JS_DATA)
    json.dump(data, open(OUT + '/data/game.json', 'w'), separators=(',', ':'))
    heroes = pg.evaluate(JS_HEROES)
    meta = {}
    for h in heroes:
        name = '%s_%s' % (h['id'], h['variant'])
        save_png('%s/assets/heroes/%s.png' % (OUT, name), h['url'])
        meta[name] = {'cw': h['cw'], 'ch': h['ch']}
    json.dump(meta, open(OUT + '/data/hero_sheets.json', 'w'))
    sp = pg.evaluate(JS_SPRITES)
    spm = {}
    for s in sp:
        fn = ''.join(ch if ch.isalnum() or ch in '-_' else '_' for ch in s['key'])
        save_png('%s/assets/sprites/%s.png' % (OUT, fn), s['url'])
        if s['flash']: save_png('%s/assets/sprites/%s_flash.png' % (OUT, fn), s['flash'])
        spm[s['key']] = {'file': fn, 'w': s['w'], 'h': s['h']}
    json.dump(spm, open(OUT + '/data/sprites.json', 'w'))
    items = pg.evaluate(JS_ITEMS)
    for it in items: save_png('%s/assets/items/%s.png' % (OUT, it['key']), it['url'])
    json.dump({i['key']: {'w': i['w'], 'h': i['h']} for i in items}, open(OUT + '/data/items.json', 'w'))
    tiles = pg.evaluate(JS_TILES)
    tm = []
    for t in tiles:
        fn = '%s_%d_%d' % (t['world'], t['bio'], t['n'])
        save_png('%s/assets/tiles/%s.png' % (OUT, fn), t['url'])
        tm.append({'file': fn, 'world': t['world'], 'bio': t['bio']})
    json.dump(tm, open(OUT + '/data/tiles.json', 'w'))
    print('heroes sheets', len(heroes), 'sprites', len(sp), 'items', len(items), 'tiles', len(tiles), 'errors', errs[:3])
    b.close()
srv.shutdown()
