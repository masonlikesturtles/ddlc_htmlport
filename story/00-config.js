// Characters, music names, starting variables and screen positions.
STORY.chars = {
  "narrator": {
    "dyn": false,
    "name": "",
    "img": "",
    "quote": false
  },
  "mc": {
    "dyn": true,
    "name": "player",
    "img": "",
    "quote": true
  },
  "s": {
    "dyn": true,
    "name": "s_name",
    "img": "sayori",
    "quote": true
  },
  "m": {
    "dyn": true,
    "name": "m_name",
    "img": "monika",
    "quote": true
  },
  "n": {
    "dyn": true,
    "name": "n_name",
    "img": "natsuki",
    "quote": true
  },
  "y": {
    "dyn": true,
    "name": "y_name",
    "img": "yuri",
    "quote": true
  },
  "ny": {
    "dyn": false,
    "name": "Nat & Yuri",
    "img": "",
    "quote": true
  }
};

STORY.audio = {
  "t1": "bgm/1.ogg",
  "t2": "bgm/2.ogg",
  "t2g": "bgm/2g.ogg",
  "t2g2": "bgm/2.ogg",
  "t2g3": "bgm/2g2.ogg",
  "t3": "bgm/3.ogg",
  "t3g": "bgm/3g.ogg",
  "t3g2": "bgm/3.ogg",
  "t3g3": "bgm/3g2.ogg",
  "t3m": "bgm/3.ogg",
  "t4": "bgm/4.ogg",
  "t4g": "bgm/4g.ogg",
  "t5": "bgm/5.ogg",
  "t5b": "bgm/5.ogg",
  "t5c": "bgm/5.ogg",
  "t6": "bgm/6.ogg",
  "t6g": "bgm/6g.ogg",
  "t6r": "bgm/6r.ogg",
  "t6s": "bgm/6s.ogg",
  "t7": "bgm/7.ogg",
  "t7a": "bgm/7.ogg",
  "t7g": "bgm/7g.ogg",
  "t8": "bgm/8.ogg",
  "t9": "bgm/9.ogg",
  "t9g": "bgm/9g.ogg",
  "t10": "bgm/10.ogg",
  "t10y": "bgm/10-yuri.ogg",
  "td": "bgm/d.ogg",
  "m1": "bgm/m1.ogg",
  "mend": "bgm/monika-end.ogg",
  "ghostmenu": "bgm/ghostmenu.ogg",
  "g1": "bgm/g1.ogg",
  "g2": "bgm/g2.ogg",
  "hb": "bgm/heartbeat.ogg",
  "closet_open": "sfx/closet-open.ogg",
  "closet_close": "sfx/closet-close.ogg",
  "page_turn": "sfx/pageflip.ogg",
  "fall": "sfx/fall.ogg"
};

STORY.transforms = {
 "s_kill_bg_start": {
  "xalign": 0.5,
  "yalign": 0.5,
  "zoom": 1.1
 },
 "s_kill_start": {
  "xalign": 0.3,
  "yalign": 0.25,
  "zoom": 0.8
 },
 "dizzy": {},
 "credits_scroll": {},
 "credits_text_scroll": {},
 "credits_sticker_scroll": {},
 "credits_scroll_right": {
  "xalign": 0.9
 },
 "credits_scroll_left": {
  "xalign": 0.1
 },
 "credits_text_scroll_right": {},
 "credits_text_scroll_left": {},
 "credits_sticker_1": {
  "xalign": 0.32
 },
 "credits_sticker_2": {
  "xalign": 0.44
 },
 "credits_sticker_3": {
  "xalign": 0.56
 },
 "credits_sticker_4": {
  "xalign": 0.68
 },
 "tcommon": {
  "alpha": 1.0
 },
 "tinstant": {
  "alpha": 1.0
 },
 "focus": {
  "alpha": 1.0
 },
 "sink": {
  "alpha": 1.0
 },
 "hop": {
  "alpha": 1.0
 },
 "hopfocus": {
  "alpha": 1.0
 },
 "dip": {
  "alpha": 1.0
 },
 "panic": {
  "alpha": 1.0
 },
 "leftin": {
  "xcenter": -300.0,
  "alpha": 1.0
 },
 "thide": {
  "alpha": 0.0
 },
 "lhide": {},
 "t41": {
  "xcenter": 200.0
 },
 "t42": {
  "xcenter": 493.0
 },
 "t43": {
  "xcenter": 786.0
 },
 "t44": {
  "xcenter": 1080.0
 },
 "t31": {
  "xcenter": 240.0
 },
 "t32": {
  "xcenter": 640.0
 },
 "t33": {
  "xcenter": 1040.0
 },
 "t21": {
  "xcenter": 400.0
 },
 "t22": {
  "xcenter": 880.0
 },
 "t11": {
  "xcenter": 640.0
 },
 "i41": {
  "xcenter": 200.0
 },
 "i42": {
  "xcenter": 493.0
 },
 "i43": {
  "xcenter": 786.0
 },
 "i44": {
  "xcenter": 1080.0
 },
 "i31": {
  "xcenter": 240.0
 },
 "i32": {
  "xcenter": 640.0
 },
 "i33": {
  "xcenter": 1040.0
 },
 "i21": {
  "xcenter": 400.0
 },
 "i22": {
  "xcenter": 880.0
 },
 "i11": {
  "xcenter": 640.0
 },
 "f41": {
  "xcenter": 200.0
 },
 "f42": {
  "xcenter": 493.0
 },
 "f43": {
  "xcenter": 786.0
 },
 "f44": {
  "xcenter": 1080.0
 },
 "f31": {
  "xcenter": 240.0
 },
 "f32": {
  "xcenter": 640.0
 },
 "f33": {
  "xcenter": 1040.0
 },
 "f21": {
  "xcenter": 400.0
 },
 "f22": {
  "xcenter": 880.0
 },
 "f11": {
  "xcenter": 640.0
 },
 "s41": {
  "xcenter": 200.0
 },
 "s42": {
  "xcenter": 493.0
 },
 "s43": {
  "xcenter": 786.0
 },
 "s44": {
  "xcenter": 1080.0
 },
 "s31": {
  "xcenter": 240.0
 },
 "s32": {
  "xcenter": 640.0
 },
 "s33": {
  "xcenter": 1040.0
 },
 "s21": {
  "xcenter": 400.0
 },
 "s22": {
  "xcenter": 880.0
 },
 "s11": {
  "xcenter": 640.0
 },
 "h41": {
  "xcenter": 200.0
 },
 "h42": {
  "xcenter": 493.0
 },
 "h43": {
  "xcenter": 786.0
 },
 "h44": {
  "xcenter": 1080.0
 },
 "h31": {
  "xcenter": 240.0
 },
 "h32": {
  "xcenter": 640.0
 },
 "h33": {
  "xcenter": 1040.0
 },
 "h21": {
  "xcenter": 400.0
 },
 "h22": {
  "xcenter": 880.0
 },
 "h11": {
  "xcenter": 640.0
 },
 "hf41": {
  "xcenter": 200.0
 },
 "hf42": {
  "xcenter": 493.0
 },
 "hf43": {
  "xcenter": 786.0
 },
 "hf44": {
  "xcenter": 1080.0
 },
 "hf31": {
  "xcenter": 240.0
 },
 "hf32": {
  "xcenter": 640.0
 },
 "hf33": {
  "xcenter": 1040.0
 },
 "hf21": {
  "xcenter": 400.0
 },
 "hf22": {
  "xcenter": 880.0
 },
 "hf11": {
  "xcenter": 640.0
 },
 "d41": {
  "xcenter": 200.0
 },
 "d42": {
  "xcenter": 493.0
 },
 "d43": {
  "xcenter": 786.0
 },
 "d44": {
  "xcenter": 1080.0
 },
 "d31": {
  "xcenter": 240.0
 },
 "d32": {
  "xcenter": 640.0
 },
 "d33": {
  "xcenter": 1040.0
 },
 "d21": {
  "xcenter": 400.0
 },
 "d22": {
  "xcenter": 880.0
 },
 "d11": {
  "xcenter": 640.0
 },
 "l41": {
  "xcenter": 200.0
 },
 "l42": {
  "xcenter": 493.0
 },
 "l43": {
  "xcenter": 786.0
 },
 "l44": {
  "xcenter": 1080.0
 },
 "l31": {
  "xcenter": 240.0
 },
 "l32": {
  "xcenter": 640.0
 },
 "l33": {
  "xcenter": 1040.0
 },
 "l21": {
  "xcenter": 400.0
 },
 "l22": {
  "xcenter": 880.0
 },
 "l11": {
  "xcenter": 640.0
 },
 "face": {
  "xcenter": 640.0
 },
 "cgfade": {
  "alpha": 0.0
 },
 "n_cg2_wiggle": {},
 "n_cg2_wiggle_loop": {},
 "n_cg2_zoom": {
  "xalign": 0.5,
  "yalign": 0.5
 },
 "noise_alpha": {
  "alpha": 0.25
 },
 "noisefade": {
  "alpha": 0.4
 },
 "vignettefade": {
  "alpha": 1.0
 },
 "vignetteflicker": {
  "alpha": 0.0
 },
 "layerflicker": {
  "xalign": 0.5,
  "yalign": 0.5,
  "zoom": 1.0
 },
 "rewind": {
  "xalign": 0.5,
  "yalign": 0.5,
  "zoom": 1.2
 },
 "heartbeat": {
  "xcenter": 1.0
 },
 "heartbeat2": {
  "xalign": 0.5,
  "yalign": 0.5,
  "zoom": 1.0
 },
 "yuripupils_move": {},
 "malpha": {}
};

STORY.defaults = [
  ["persistent.demo", "false"],
  ["persistent.steam", "(\"steamapps\" in config.basedir.lower())"],
  ["persistent.playername", "\"\""],
  ["player", "persistent.playername"],
  ["persistent.playthrough", "0"],
  ["persistent.yuri_kill", "0"],
  ["persistent.seen_eyes", "null"],
  ["persistent.seen_sticker", "null"],
  ["persistent.ghost_menu", "null"],
  ["persistent.seen_ghost_menu", "null"],
  ["seen_eyes_this_chapter", "false"],
  ["persistent.anticheat", "0"],
  ["persistent.clear", "[false, false, false, false, false, false, false, false, false, false]"],
  ["persistent.special_poems", "null"],
  ["persistent.clearall", "null"],
  ["persistent.menu_bg_m", "null"],
  ["persistent.first_load", "null"],
  ["persistent.first_poem", "null"],
  ["persistent.seen_colors_poem", "null"],
  ["persistent.monika_back", "null"],
  ["persistent.autoload", "\"\""],
  ["persistent.deleted_saves", "false"],
  ["persistent.current_monikatopic", "0"],
  ["persistent.first_run", "false"],
  ["persistent.oldversion", "\"\""],
  ["in_sayori_kill", "null"],
  ["in_yuri_kill", "null"],
  ["anticheat", "0"],
  ["allow_skipping", "true"],
  ["basedir", "config.basedir"],
  ["chapter", "0"],
  ["currentpos", "0"],
  ["faint_effect", "null"],
  ["s_name", "\"Sayori\""],
  ["m_name", "\"Monika\""],
  ["n_name", "\"Natsuki\""],
  ["y_name", "\"Yuri\""],
  ["n_poemappeal", "[0, 0, 0]"],
  ["s_poemappeal", "[0, 0, 0]"],
  ["y_poemappeal", "[0, 0, 0]"],
  ["m_poemappeal", "[0, 0, 0]"],
  ["poemwinner", "['sayori', 'sayori', 'sayori']"],
  ["s_readpoem", "false"],
  ["n_readpoem", "false"],
  ["y_readpoem", "false"],
  ["m_readpoem", "false"],
  ["n_read3", "false"],
  ["y_read3", "false"],
  ["n_poemearly", "false"],
  ["poemsread", "0"],
  ["n_appeal", "0"],
  ["s_appeal", "0"],
  ["y_appeal", "0"],
  ["m_appeal", "0"],
  ["n_exclusivewatched", "false"],
  ["y_exclusivewatched", "false"],
  ["y_gave", "false"],
  ["y_ranaway", "false"],
  ["ch1_choice", "\"sayori\""],
  ["help_sayori", "null"],
  ["help_monika", "null"],
  ["ch4_scene", "\"yuri\""],
  ["ch4_name", "\"Yuri\""],
  ["sayori_confess", "true"],
  ["natsuki_23", "null"],
  ["persistent.monikatopics", "[]"],
  ["persistent.monika_reload", "0"],
  ["persistent.tried_skip", "null"],
  ["persistent.monika_kill", "null"],
];
