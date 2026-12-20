// Minimal Ren'Py-subset interpreter for the compiled DDLC story.
function Engine(story, ui, store) {
  if (!Array.prototype.remove) Object.defineProperty(Array.prototype, "remove", { value: function (x) { const i = this.indexOf(x); if (i >= 0) this.splice(i, 1); }, enumerable: false });
  const E = this, S = story;
  const sink = new Proxy(function () {}, { get: () => sink, set: () => true, apply: () => sink });
  const P = JSON.parse(store.getItem("ddlc_p") || "{}");
  if (!Array.isArray(P.missing)) P.missing = [];
  const sig = (t, l) => ({ sig: t, l });
  const R = {
    random: { randint: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), random: Math.random, choice: a => a[Math.floor(Math.random() * a.length)] },
    file(p) { const m = /(\w+)\.chr/.exec(p); if (m && P.missing.includes(m[1])) throw new Error("missing " + p); return { read() { return "" } }; },
    jump(l) { throw sig("jump", l); },
    full_restart() { throw sig("end"); },
    save_persistent() { E.save(); },
    quit() { throw sig("end"); },
    has(c, x) { return c == null ? false : typeof c === "string" ? c.includes(x) : Array.isArray(c) ? c.includes(x) : x in c; },
    iter(x) { return typeof x === "number" ? [...Array(x).keys()] : x; },
    eval: x => ev(String(x)), exec: x => run_py(String(x)),
    music: sink, sound: sink,
  };
  const rp = new Proxy(R, { get: (t, k) => k in t ? t[k] : sink });
  const fns = {
    persistent: P, renpy: rp, config: new Proxy({ developer: false }, { get: (t, k) => k in t ? t[k] : false, set: (t, k, v) => (t[k] = v, true) }),
    style: sink, gui: sink, store: sink, audio: sink, preferences: sink, Function: sink,
    str: String, int: x => parseInt(x) || 0, len: x => x.length, range: (a, b) => b === undefined ? [...Array(a).keys()] : Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i), random: { choice: a => a[Math.floor(Math.random() * a.length)], randint: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), random: Math.random, shuffle: a => a.sort(() => Math.random() - .5) }, list: x => Array.from(x),
    pause: () => {}, restart_interaction: () => {}, renpy_input: sink,
    delete_character: n => { if (!P.missing.includes(n)) P.missing.push(n); E.save(); ui.chars && ui.chars(); },
    restore_char: n => { P.missing = P.missing.filter(x => x != n); E.save(); ui.chars && ui.chars(); },
    restore_all_characters: () => { P.missing.length = 0; E.save(); },
    restore_relevant_characters: () => {
      fns.restore_all_characters(); const p = P.playthrough;
      if (p == 1 || p == 2) fns.delete_character("sayori");
      if (p == 3) ["sayori", "natsuki", "yuri"].forEach(fns.delete_character);
      if (p == 4) fns.delete_character("monika");
    },
    glitchtext: n => { const c = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?@#$%&*"; let s = ""; for (let i = 0; i < n; i++) s += c[Math.floor(Math.random() * c.length)]; return s; },
    datetime: { datetime: { now: () => Date.now() / 1000 } },
    _window_hide: () => {}, _window_show: () => {}, renpy_notify: () => {},
    delete_all_saves: () => {}, get_pos: () => 0,
  };
  const Vt = {};
  const V = new Proxy(Vt, {
    has: () => true,
    get: (t, k) => k in t ? t[k] : k in fns ? fns[k] : (typeof k === "string" && k in globalThis) ? globalThis[k] : undefined,
    set: (t, k, v) => (t[k] = v, true),
  });
  E.V = V; E.P = P; E.fns = fns;
  const mk = src => new Function("V", "R", "with(V){" + src + "}");
  function ev(x) { try { return mk("return (" + x + ")")(V, R); } catch (e) { return undefined; } }
  function run_py(src) { mk(src)(V, R); }
  E.resumeLabel = () => { const al = P.autoload; if (!al || !S.labels[al]) return "start"; if ((P.yuri_kill | 0) > 0 && al === "yuri_kill_2") P.yuri_kill += 200; return al; };
  E.save = () => { try { store.setItem("ddlc_p", JSON.stringify(P)); } catch (e) {} };

  let stack = [], sprites = {}, over = {};
  const interp = t => t.replace(/\[\[/g, "\u0001").replace(/\[(\w+)\]/g, (m, k) => V[k] == null ? "" : V[k]).replace(/\u0001/g, "[")
    .replace(/\{[^}]*\}/g, "").replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\n/g, "\n");
  const pushLabel = (l, call) => { if (!S.labels[l]) { console.warn("missing label", l); return; } stack.push({ n: S.labels[l], i: 0, call, label: l }); };
  const imgFor = core => {
    for (let k = core.length; k > 0; k--) {
      let im = S.images[core.slice(0, k).join(" ")], d = 0, p = {};
      while (im && im.ref && d++ < 4) { p = Object.assign({}, im.p || {}, p); im = S.images[im.ref]; }
      if (im) return d ? Object.assign({}, im, { p: Object.assign({}, im.p || {}, p) }) : im;
    }
  };
  const posX = p => { const tt = (S.transforms || {})[p]; if (tt && tt.xcenter != null) return tt.xcenter / 1280; const m = /^[tlrh](\d)(\d)$/.exec(p); if (!m) return null; const n = +m[1], i = +m[2] - 1; return ({ 1: [.5], 2: [.3125, .6875], 3: [.1875, .5, .8125], 4: [.15625, .38516, .61406, .84375] })[n][i]; };
  E.stats = { says: 0, errors: 0 }; E.where = () => stack.map(f => f.label || "-").join(">");

  E.start = async function (label) {
    for (const [t, ex] of S.defaults) {
      const v = ev(ex);
      if (t.startsWith("persistent.")) { const k = t.slice(11); if (P[k] === undefined) P[k] = v; }
      else if (!(t in Vt)) Vt[t] = v;
    }
    for (const k of ["s", "n", "y"]) { if (typeof Vt[k + "_appeal"] !== "number") Vt[k + "_appeal"] = 0; if (!Array.isArray(Vt[k + "_poemappeal"])) Vt[k + "_poemappeal"] = [0, 0, 0, 0, 0, 0]; }
    if (!Array.isArray(Vt.poemwinner)) Vt.poemwinner = ["", "", "", "", "", ""];
    P.playthrough = P.playthrough || 0; P.playername = P.playername || ""; Vt.player = P.playername;
    stack = []; pushLabel(label || "start", true);
    while (true) {
      try { if (await loop() === "end") { E.save(); return; } } catch (e) {
        if (e && e.sig === "jump") { while (stack.length) { const f = stack.pop(); if (f.call) { pushLabel(e.l, true); break; } } if (!stack.length) pushLabel(e.l, true); }
        else if (e && e.sig === "end") { E.save(); return; } else { console.error(e); E.stats.errors++; }
      }
    }
  };
  let idle = 0;
  async function loop() {
    while (stack.length) {
      if (++idle % 2000 === 0) await new Promise(r => setTimeout(r, 0));
      if (idle > 30000) { console.warn("stuck at", E.where()); E.stuck = E.where(); return "end"; }
      const f = stack[stack.length - 1];
      if (f.w && f.i >= f.n.length) { if (ev(f.w)) { f.i = 0; continue; } stack.pop(); continue; }
      if (f.i >= f.n.length) { stack.pop(); continue; }
      const nd = f.n[f.i++];
      (E.last = E.last || []).push(nd[0] + ":" + String(nd[1] || "").slice(0, 28) + "@" + (f.label || "-")); if (E.last.length > 24) E.last.shift();
      switch (nd[0]) {
        case "say": { idle = 0;
          const c = S.chars[nd[1]] || { name: nd[1], dyn: false };
          if (nd[2] && c.img) { const s = sprites[c.img]; if (s) { s.attrs = [nd[2]]; await ui.sprites(sprites, S, imgFor); } }
          const name = c.dyn ? String(V[c.name] ?? "") : c.name;
          if (E.slowcb && nd[1] === "m" && !P.monika_kill && P.missing.includes("monika")) { P.tried_skip = true; await ui.pause(2); throw sig("jump", "ch30_end"); }
          E.stats.says++; E.save();
          await ui.say(name, (c.quote ? "\u201c" : "") + interp(nd[3]) + (c.quote ? "\u201d" : ""));
          break;
        }
        case "scene": sprites = {}; over = {}; await ui.scene(imgFor(nd[1].split(" ")) || { color: "#000" }, sprites, over); break;
        case "show": {
          const core = nd[1], tag = nd[4] || core[0], im = imgFor(core);
          if (im && im.layers) {
            const s = sprites[tag] || (sprites[tag] = { x: .5, attrs: [], z: nd[3] });
            if (core.length > 1) s.attrs = core.slice(1); if (nd[2] && posX(nd[2]) != null) s.x = posX(nd[2]); s.z = nd[3];
            await ui.sprites(sprites, S, imgFor);
          } else if (im && tag === "bg") await ui.scene(im, sprites, over, true);
          else if (im) { over[nd[4] || core.join(" ")] = Object.assign({}, im, { z: nd[3], p: Object.assign({}, im.p || {}, (S.transforms || {})[nd[2]] || {}, nd[5] || {}) }); await ui.overlay(over); }
          break;
        }
        case "hide": delete sprites[nd[1]]; for (const k of Object.keys(over)) if (k.split(" ")[0] === nd[1]) delete over[k]; await ui.sprites(sprites, S, imgFor); await ui.overlay(over); break;
        case "play": { let pf = S.audio[nd[2]]; if (!pf) pf = (nd[2].match(/(?:bgm|sfx)\/[^"<>]+?\.(?:ogg|mp3|wav)/) || [])[0]; if (pf) pf = pf.replace(/<[^>]*>/g, ""); if (pf && pf.includes("/")) ui.play(nd[1], pf); break; }
        case "stop": ui.stop(nd[1]); break;
        case "pause": idle = 0; await ui.pause(nd[1]); break;
        case "py": if (nd[1].includes("slow_nodismiss")) E.slowcb = true; try { mk(nd[1])(V, R); } catch (e) { if (e && e.sig) throw e; } break;
        case "if": for (const [c, b] of nd[1]) if (ev(c)) { stack.push({ n: b, i: 0 }); break; } break;
        case "while": if (ev(nd[1])) { f.i--; stack.push({ n: nd[2], i: 0, w: nd[1] }); f.i++; } break;
        case "menu": { idle = 0;
          const opts = nd[2].filter(o => !o[1] || ev(o[1]));
          if (!opts.length) break;
          const k = await ui.menu(nd[1] ? interp(nd[1][3]) : "", opts.map(o => interp(o[0])));
          stack.push({ n: opts[k][2], i: 0 }); break;
        }
        case "jump": throw sig("jump", nd[1]);
        case "call":
          if (nd[1] === "poem") { const w = await ui.poem(); const ch = V.chapter | 0; V.poemwinner[ch] = w; Vt[w[0] + "_appeal"]++; Vt[w[0] + "_poemappeal"][ch] = 1; break; }
          pushLabel(nd[1], true); break;
        case "calle": { const nm = ev(nd[1]); if (nm) pushLabel(String(nm), true); break; }
        case "ret": while (stack.length && !stack.pop().call); break;
      }
    }
    return "end";
  }
}
if (typeof module !== "undefined") module.exports = Engine;
