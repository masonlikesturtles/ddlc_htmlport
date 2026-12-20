#!/usr/bin/env python3
"""Compile a DDLC Ren'Py project into story.json for the web engine, and copy used assets.
Usage: python3 build.py path/to/ddlc-renpy-project outdir"""
import re, sys, json, shutil, pathlib
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2]); game = src / "game"
STR = r'"((?:[^"\\]|\\.)*)"'
KW = {"scene","show","hide","with","play","stop","queue","jump","call","return","pause","window","menu","label","if","elif","else","while","python","nvl","init","define","default","image","transform","screen","style","pass","translate","$"}
labels, images, chars, audio, defaults = {}, {}, {}, {}, []
label_file = {}
used = set()
PR = r'\b(xalign|yalign|xcenter|ycenter|zoom|alpha)\s+(-?[\d.]+)'
def props(ls):
    p = {}
    for a, t in ls:
        if t == 'truecenter': p.update(xalign=.5, yalign=.5); continue
        anim = re.match(r'(linear|ease\w*)\b', t)
        for k, v in re.findall(PR, t):
            if anim and k != 'alpha': continue
            p[k] = float(v)
    return p
transforms = {}
def norm(p): return p[7:] if p.startswith('images/') else p


def lines_of(path):
    res = []
    for raw in path.read_text(encoding="utf-8", errors="replace").splitlines():
        if not raw.strip() or raw.strip().startswith("#"): continue
        res.append((len(raw) - len(raw.lstrip(" ")), raw.strip()))
    return res

def jsx(e):
    e = e.replace("\\n", "\\n")
    e = re.sub(r'\bTrue\b', 'true', e); e = re.sub(r'\bFalse\b', 'false', e); e = re.sub(r'\bNone\b', 'null', e)
    e = re.sub(r'\bis not null\b', '!= null', e); e = re.sub(r'\bis null\b', '== null', e)
    e = re.sub(r'([\w.\[\]"\']+) not in ([\w.\[\]]+)', r'!R.has(\2,\1)', e)
    e = re.sub(r'([\w.\[\]"\']+) in ([\w.\[\]]+)(?=\s*(\)|&&|\|\||$|:))', r'R.has(\2,\1)', e)
    e = re.sub(r'\band\b', '&&', e); e = re.sub(r'\bor\b', '||', e); e = re.sub(r'\bnot\b\s*', '!', e)
    return e

def py_block(ls):
    # ls: list of (indent, text) python lines -> JS source
    js, stack, skip = [], [], None
    kinds = []
    for ind, t in ls:
        if skip is not None:
            if ind > skip: continue
            skip = None
        if re.match(r'(import|from|global|print|pass|del|class)\b', t): continue
        if t.startswith("def "): skip = ind; continue
        cont = re.match(r'(elif|else|except)\b', t)
        while stack and stack[-1] >= ind:
            stack.pop(); kinds.pop()
            if not (cont and (not stack or stack[-1] < ind) and not (stack and stack[-1] >= ind)): js.append("}")
            else: break
        m = re.match(r'(if|elif|while) (.*):$', t)
        if m:
            kw = {"if":"if","elif":"} else if","while":"while"}[m.group(1)]
            if kw == "} else if" and js and js[-1] == "}": js.pop()
            js.append("%s (%s) {" % (kw, jsx(m.group(2)))); stack.append(ind); kinds.append("blk"); continue
        if t == "else:":
            if js and js[-1] == "}": js.pop()
            js.append("} else {"); stack.append(ind); kinds.append("blk"); continue
        if t == "try:": js.append("try {"); stack.append(ind); kinds.append("try"); continue
        if t.startswith("except"):
            if js and js[-1] == "}": js.pop()
            js.append("} catch(_e) {"); stack.append(ind); kinds.append("exc"); continue
        m = re.match(r'for (\w+) in (.*):$', t)
        if m: js.append("for (let %s of R.iter(%s)) {" % (m.group(1), jsx(m.group(2)))); stack.append(ind); kinds.append("blk"); continue
        js.append(jsx(t) + ";" if "try" in kinds else "try { " + jsx(t) + "; } catch (e) { if (e && e.sig) throw e; }")
    js += ["}"] * len(stack)
    return "\n".join(js)

def say_parse(t):
    m = re.match(r'^(?:(\w+)(?:\s+(\w+))?\s+)?' + STR + r'(?:\s+with\s+\w+)?$', t)
    if not m: return None
    who, attr, text = m.groups()
    if who in KW: return None
    return ["say", who or "narrator", attr or "", text]

def block(ls, i, ind):
    nodes = []; last_abs = [0.0]
    while i < len(ls) and ls[i][0] >= ind:
        cur, t = ls[i]
        if cur > ind: i += 1; continue
        i += 1
        kids_start = i
        while i < len(ls) and ls[i][0] > cur: i += 1
        kids = ls[kids_start:i]
        kid_ind = kids[0][0] if kids else cur + 4
        w = t.split()
        h = w[0].rstrip(":")
        pm = re.match(r'\$ pause\(([\d.]+)\)$', t)
        pd = re.match(r'\$ pause\(([\d.]+) - \(datetime\.datetime\.now\(\) - starttime\)\.total_seconds\(\)\)$', t)
        if t.startswith("$ starttime"): last_abs[0] = 0.0; nodes.append(["py", py_block([(0, t[2:])])])
        elif pd:
            T = float(pd.group(1)); dly = max(0.0, T - last_abs[0]); last_abs[0] = T
            if dly > 0: nodes.append(["pause", round(dly, 3)])
        elif pm: nodes.append(["pause", float(pm.group(1))])
        elif t.startswith("$ "): nodes.append(["py", py_block([(0, t[2:])])])
        elif t in ("python:", "python hide:") or t.startswith("python"): nodes.append(["py", py_block([(a - kid_ind, b) for a, b in kids])])
        elif h == "if":
            br = [[jsx(t[3:-1]), block(kids, 0, kid_ind)]]
            while i < len(ls) and ls[i][0] == cur and ls[i][1].split()[0] in ("elif", "else"):
                t2 = ls[i][1]; i += 1; s2 = i
                while i < len(ls) and ls[i][0] > cur: i += 1
                k2 = ls[s2:i]
                br.append([jsx(t2[5:-1]) if t2.startswith("elif") else "true", block(k2, 0, k2[0][0] if k2 else cur + 4)])
            nodes.append(["if", br])
        elif h == "while": nodes.append(["while", jsx(t[6:-1]), block(kids, 0, kid_ind)])
        elif h == "menu":
            ch, prompt, j = [], None, 0
            while j < len(kids):
                a, b = kids[j]; j += 1; s2 = j
                while j < len(kids) and kids[j][0] > a: j += 1
                k2 = kids[s2:j]
                m = re.match(STR + r'(?:\s+if\s+(.*))?:$', b)
                if m: ch.append([m.group(1), jsx(m.group(2)) if m.group(2) else "", block(k2, 0, k2[0][0] if k2 else a + 4)])
                else:
                    s = say_parse(b)
                    if s: prompt = s
            nodes.append(["menu", prompt, ch])
        elif h == "label":
            lm = re.match(r'label (\w+)', t)
            if lm:
                child = block(kids, 0, kid_ind)
                labels[lm.group(1)] = child
                nodes.extend(child)
        elif h == "jump": nodes.append(["jump", w[1]])
        elif h == "call":
            if w[1] == "screen": continue
            if w[1] == "expression":
                ex = re.sub(r'\s+(pass\b.*|from\b.*)$', '', t[len("call expression "):]).strip()
                nodes.append(["calle", jsx(ex)]); continue
            nodes.append(["call", re.match(r'(\w+)', w[1]).group(1)])
        elif h == "return": nodes.append(["ret"])
        elif h == "scene": nodes.append(["scene", " ".join(re.split(r'\s+(?:with|at|zorder|onlayer)\b', t[6:])[0].split())])
        elif h == "show":
            if w[1] == "screen": continue
            head = re.split(r'\s+(?:with|behind|onlayer)\b', t[:-1] if t.endswith(":") else t)[0]
            z = re.search(r'zorder (\d+)', head); pos = re.search(r'\bat ([\w]+)', head)
            core = re.split(r'\s+(?:at|zorder|as)\b', head)[0].split()[1:]
            al = re.search(r'\bas (\w+)', head)
            nodes.append(["show", core, pos.group(1) if pos else "", int(z.group(1)) if z else 1, al.group(1) if al else "", props(kids) if t.endswith(":") else {}])
        elif h == "hide":
            if w[1] != "screen": nodes.append(["hide", w[1]])
        elif h in ("play", "queue") and len(w) > 2 and w[1] in ("music", "sound", "audio"):
            nodes.append(["play", w[1], t.split(None, 2)[2].split(" fade")[0].split(" loop")[0].strip()])
        elif h == "stop": nodes.append(["stop", w[1] if len(w) > 1 else "music"])
        elif h == "pause": nodes.append(["pause", float(w[1]) if len(w) > 1 and re.match(r'[\d.]+$', w[1]) else 0])
        elif h in KW: pass
        else:
            s = say_parse(t)
            if s: nodes.append(s)
    return nodes

def top(path):
    ls = lines_of(path); i = 0; order = []
    while i < len(ls):
        ind, t = ls[i]; i += 1
        if ind != 0: continue
        s = i
        while i < len(ls) and ls[i][0] > 0: i += 1
        kids = ls[s:i]
        m = re.match(r'label (\w+)(?:\(.*\))?:$', t)
        if m: labels[m.group(1)] = block(kids, 0, kids[0][0] if kids else 4); order.append(m.group(1)); continue
        m = re.match(r'image ([\w ]+?) = (.*)$', t)
        if m:
            nm, ex = m.group(1), m.group(2)
            if ex.startswith("Composite"):
                p = re.findall(r'\((\d+), (\d+)\), "([^"]+)"', ex)
                images[nm] = {"layers": [[int(a), int(b), norm(f)] for a, b, f in p]}; used.update(norm(f) for _, _, f in p)
            else:
                f = re.search(STR, ex); c = re.match(r'"(#[0-9a-fA-F]{6,8})"$', ex)
                tx = re.match(r'Text\("((?:[^"\\]|\\.)*)"(?:.*?size=(\d+))?', ex)
                isf = f and re.match(r'^[\w\-./ ]+\.(png|jpg|jpeg|webp)$', f.group(1), re.I)
                if c: images[nm] = {"color": c.group(1)}
                elif tx: images[nm] = {"text": tx.group(1), "size": int(tx.group(2) or 28)}
                elif isf and not ex.startswith(("im.", "Movie")): images[nm] = {"file": norm(f.group(1))}; used.add(norm(f.group(1)))
            continue
        m = re.match(r'image ([\w ]+):$', t)
        if m:
            for ki, (a, bb) in enumerate(kids):
                s = re.match(r'(?:contains\s*:\s*)?' + STR, bb) or re.search(r'^' + STR + r'(?:\s+with.*)?$', bb)
                if s:
                    v = s.group(1)
                    if re.match(r'^[\w\-./ ]+\.(png|jpg|jpeg|webp)$', v, re.I): images[m.group(1)] = {"file": norm(v)}; used.add(norm(v))
                    elif re.match(r'^[\w ]+$', v): images[m.group(1)] = {"ref": v}
                    else: break
                    rest = []
                    for a2, b2 in kids[ki + 1:]:
                        if a2 < a: break
                        rest.append((a2, b2))
                    pp = props(rest)
                    if pp: images[m.group(1)]["p"] = pp
                    break
            continue
        m = re.match(r'transform (\w+)(?:\(.*\))?:$', t)
        if m:
            tp = props(kids)
            if len(kids) == 1:
                c1 = re.match(r'\w+\((\d+)\)$', kids[0][1])
                if c1: tp = {"xcenter": float(c1.group(1))}
            transforms[m.group(1)] = tp; continue
        m = re.match(r'define (\w+) = (Dynamic)?Character\((.*)\)$', t)
        if m:
            a = re.match(r"\s*(?:_\()?['\"]([^'\"]*)['\"]", m.group(3)); im = re.search(r"image='(\w+)'", m.group(3))
            chars[m.group(1)] = {"dyn": bool(m.group(2)), "name": a.group(1) if a else "", "img": im.group(1) if im else "", "quote": "what_prefix" in m.group(3)}
            continue
        m = re.match(r'define audio\.(\w+) = "(?:<[^>]*>)?([^"]+)"', t)
        if m: audio[m.group(1)] = m.group(2); continue
        m = re.match(r'default ([\w.]+) = (.*)$', t)
        if m: defaults.append([m.group(1), jsx(m.group(2))])
    return order

def fallthrough(order):
    for a, nxt in zip(order, order[1:]):
        body = labels.get(a)
        if body is not None and (not body or body[-1][0] not in ("ret", "jump")): body.append(["jump", nxt])

LEGEND = """// Each line below is one step of the story, in order. Edit text freely; keep the quotes, commas and brackets.
//   ["say", "who", "expression", "text"]      who = key from 00-config.js chars (m, s, n, y, mc, narrator). [player] = player's name
//   ["scene", "bg club_day"]                  new background (clears everyone)      ["hide", "monika"]
//   ["show", ["monika","5"], "t11", 2, "", {}] image words, position, layer, alias, extra props
//   ["play", "music", "t2"]  ["stop", "music"]   ["pause", 1.5]   (seconds; 0 = wait for a click)
//   ["menu", prompt, [ ["choice text", "condition or empty", [ ...steps... ]], ... ]]
//   ["if", [ ["condition", [ ...steps... ]], ["true", [ ...else steps... ]] ]]     ["while", "condition", [ ...steps... ]]
//   ["jump", "label"]  ["call", "label"]  ["calle", "expression giving a label"]  ["ret"]
//   ["py", "javascript code"]                 runs a line of game logic (persistent.x = 1; delete_character('monika'); ...)
"""
def js(x): return json.dumps(x, ensure_ascii=False)
def fmt(nodes, ind):
    sp = "  " * ind; out_ = []
    for n in nodes:
        k = n[0]
        if k == "if":
            out_.append(sp + '["if", [')
            for cond, blk in n[1]:
                out_.append(sp + "  [" + js(cond) + ", [")
                out_.extend(fmt(blk, ind + 2)); out_.append(sp + "  ]],")
            out_.append(sp + "]],")
        elif k == "while":
            out_.append(sp + '["while", ' + js(n[1]) + ", [")
            out_.extend(fmt(n[2], ind + 1)); out_.append(sp + "]],")
        elif k == "menu":
            out_.append(sp + '["menu", ' + js(n[1]) + ", [")
            for text, cond, blk in n[2]:
                out_.append(sp + "  [" + js(text) + ", " + js(cond) + ", [")
                out_.extend(fmt(blk, ind + 2)); out_.append(sp + "  ]],")
            out_.append(sp + "]],")
        else: out_.append(sp + js(n) + ",")
    return out_

def write_story(out):
    sd = out / "story"
    import shutil as _sh
    if sd.exists(): _sh.rmtree(sd)
    (sd / "labels").mkdir(parents=True)
    old = out / "story.js"
    if old.exists(): old.unlink()
    cfg = ["// Characters, music names, starting variables and screen positions.", "STORY.chars = " + json.dumps(chars, indent=2, ensure_ascii=False) + ";", "",
           "STORY.audio = " + json.dumps(audio, indent=2, ensure_ascii=False) + ";", "", "STORY.transforms = " + json.dumps(transforms, indent=1, ensure_ascii=False) + ";", "",
           "STORY.defaults = [", *["  " + js(d) + "," for d in defaults], "];", ""]
    (sd / "00-config.js").write_text("\n".join(cfg), encoding="utf-8")
    im = ["// Image names -> files. Layered sprites list their pieces as [x, y, file].", "Object.assign(STORY.images, {", *["  " + js(k) + ": " + js(v) + "," for k, v in images.items()], "});", ""]
    (sd / "01-images.js").write_text("\n".join(im), encoding="utf-8")
    groups = {}
    for name in labels: groups.setdefault(label_file.get(name, "misc"), []).append(name)
    files = []
    for stem, names in sorted(groups.items()):
        lines = [LEGEND, "Object.assign(STORY.labels, {", ""]
        for nm in names:
            lines.append("  // ==================== " + nm + " ====================")
            lines.append("  " + js(nm) + ": [")
            lines.extend(fmt(labels[nm], 2)); lines.append("  ],"); lines.append("")
        lines.append("});"); lines.append("")
        (sd / "labels" / (stem + ".js")).write_text("\n".join(lines), encoding="utf-8"); files.append("story/labels/" + stem + ".js")
    tags = ['<script>window.STORY={labels:{},images:{},chars:{},audio:{},defaults:[],transforms:{}}</script>', '<script src="story/00-config.js"></script>', '<script src="story/01-images.js"></script>'] + ['<script src="%s"></script>' % f for f in files]
    (out / "story" / "script-tags.txt").write_text("\n".join(tags), encoding="utf-8")

skipf = {"screens.rpy", "gui.rpy", "options.rpy", "splash.rpy", "script-poemgame.rpy", "poems.rpy", "poems_special.rpy", "console.rpy", "effects.rpy"}
for f in sorted(game.glob("*.rpy")):
    if f.name not in skipf:
        _before = set(labels); fallthrough(top(f))
        for _k in labels:
            if _k not in _before: label_file[_k] = f.stem
labels.pop("poem", None); labels.pop("splashscreen", None)
def resolve_layers(nm, depth=0):
    im = images.get(nm); res = []
    for x, y, f in (im or {}).get("layers", []):
        if re.search(r'\.(png|jpg|jpeg|webp)$', f, re.I): res.append([x, y, f]); continue
        t = images.get(f); d = 0
        while t and "ref" in t and d < 4: t = images.get(t["ref"]); d += 1
        if t and "file" in t: res.append([x, y, t["file"]]); used.add(t["file"])
        elif t and "layers" in t and depth < 4:
            for x2, y2, f2 in resolve_layers(f, depth + 1): res.append([x + x2, y + y2, f2])
    return res
for nm in [k for k, v in images.items() if "layers" in v]: images[nm]["layers"] = resolve_layers(nm)
out.mkdir(parents=True, exist_ok=True)
for v in audio.values(): used.add(v)
for n in re.findall(r'(?:sfx|bgm)/[\w .\-]+\.ogg', json.dumps(labels)): used.add(n)
write_story(out)
n = 0
for f in used:
    p = game / "images" / f if not f.startswith(("bgm/", "sfx/")) else game / f
    if not p.exists() and (game / f).exists(): p = game / f
    if not p.exists() and p.parent.exists():
        alt = [x for x in p.parent.iterdir() if x.name.lower() == p.name.lower()]
        if alt: p = alt[0]
    if p.exists(): (out / "assets" / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy(p, out / "assets" / f); n += 1
for fl in ["gui/menu_bg.png","gui/menu_art_y.png","gui/menu_art_n.png","gui/menu_art_s.png","gui/menu_art_s_break.png","gui/menu_art_m.png","gui/logo.png","gui/menu_particle.png","gui/overlay/main_menu.png"]:
    (out / "assets" / fl).parent.mkdir(parents=True, exist_ok=True); shutil.copy(game / fl, out / "assets" / fl)
for fl in ["bg/splash.png","bg/warning.png","bg/warning2.png"]:
    (out / "assets" / fl).parent.mkdir(parents=True, exist_ok=True); shutil.copy(game / "images" / fl, out / "assets" / fl)
for d in ("gui/font",):
    shutil.copytree(game / d, out / "assets" / d, dirs_exist_ok=True)
print(len(labels), "labels", len(images), "images", len(chars), "chars", len(audio), "audio", n, "files copied")
