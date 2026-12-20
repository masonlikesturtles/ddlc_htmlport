// Each line below is one step of the story, in order. Edit text freely; keep the quotes, commas and brackets.
//   ["say", "who", "expression", "text"]      who = key from 00-config.js chars (m, s, n, y, mc, narrator). [player] = player's name
//   ["scene", "bg club_day"]                  new background (clears everyone)      ["hide", "monika"]
//   ["show", ["monika","5"], "t11", 2, "", {}] image words, position, layer, alias, extra props
//   ["play", "music", "t2"]  ["stop", "music"]   ["pause", 1.5]   (seconds; 0 = wait for a click)
//   ["menu", prompt, [ ["choice text", "condition or empty", [ ...steps... ]], ... ]]
//   ["if", [ ["condition", [ ...steps... ]], ["true", [ ...else steps... ]] ]]     ["while", "condition", [ ...steps... ]]
//   ["jump", "label"]  ["call", "label"]  ["calle", "expression giving a label"]  ["ret"]
//   ["py", "javascript code"]                 runs a line of game logic (persistent.x = 1; delete_character('monika'); ...)

Object.assign(STORY.labels, {

  // ==================== playthrough2 ====================
  "playthrough2": [
    ["call", "poem"],
    ["py", "try {\nrenpy.file(config.basedir + \"/CAN YOU HEAR ME.txt\");\n} catch(_e) {\ntry { open(config.basedir + \"/CAN YOU HEAR ME.txt\", \"wb\").write(renpy.file(\"CAN YOU HEAR ME.txt\").read()); } catch (e) { if (e && e.sig) throw e; }\n}"],
    ["py", "try { chapter = 1; } catch (e) { if (e && e.sig) throw e; }"],
    ["call", "ch21_main"],
    ["call", "poemresponse_start"],
    ["call", "ch21_end"],
    ["call", "poem"],
    ["py", "try {\nrenpy.file(config.basedir + \"/iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii.txt\");\n} catch(_e) {\ntry { open(config.basedir + \"/iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii.txt\", \"wb\").write(renpy.file(\"iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii.txt\").read()); } catch (e) { if (e && e.sig) throw e; }\n}"],
    ["py", "try { chapter = 2; } catch (e) { if (e && e.sig) throw e; }"],
    ["call", "ch22_main"],
    ["call", "poemresponse_start"],
    ["call", "ch22_end"],
    ["call", "poem"],
    ["py", "try { chapter = 3; } catch (e) { if (e && e.sig) throw e; }"],
    ["call", "ch23_main"],
    ["if", [
      ["y_appeal >= 3", [
        ["call", "poemresponse_start2"],
      ]],
    ]],
    ["if", [
      ["persistent.demo", [
        ["stop", "music"],
        ["scene", "black"],
        ["say", "narrator", "", "End of demo"],
        ["ret"],
      ]],
    ]],
    ["call", "ch23_end"],
    ["ret"],
  ],

  // ==================== start ====================
  "start": [
    ["py", "try { anticheat = persistent.anticheat; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { chapter = 0; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { _dismiss_pause = config.developer; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { s_name = \"???\"; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { m_name = \"Girl 3\"; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { n_name = \"Girl 2\"; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { y_name = \"Girl 1\"; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { quick_menu = true; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { style.say_dialogue = style.normal; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { in_sayori_kill = null; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { allow_skipping = true; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { config.allow_skipping = true; } catch (e) { if (e && e.sig) throw e; }"],
    ["if", [
      ["persistent.playthrough == 0", [
        ["py", "try { chapter = 0; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch0_main"],
        ["call", "poem"],
        ["py", "try { chapter = 1; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch1_main"],
        ["call", "poemresponse_start"],
        ["call", "ch1_end"],
        ["call", "poem"],
        ["py", "try { chapter = 2; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch2_main"],
        ["call", "poemresponse_start"],
        ["call", "ch2_end"],
        ["call", "poem"],
        ["py", "try { chapter = 3; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch3_main"],
        ["call", "poemresponse_start"],
        ["call", "ch3_end"],
        ["py", "try { chapter = 4; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch4_main"],
        ["py", "try {\nrenpy.file(config.basedir + \"/hxppy thxughts.png\");\n} catch(_e) {\ntry { open(config.basedir + \"/hxppy thxughts.png\", \"wb\").write(renpy.file(\"hxppy thxughts.png\").read()); } catch (e) { if (e && e.sig) throw e; }\n}"],
        ["py", "try { chapter = 5; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch5_main"],
        ["call", "endgame"],
        ["ret"],
      ]],
      ["persistent.playthrough == 1", [
        ["py", "try { chapter = 0; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch10_main"],
        ["jump", "playthrough2"],
      ]],
      ["persistent.playthrough == 2", [
        ["py", "try { chapter = 0; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch20_main"],
        ["call", "poem"],
        ["py", "try {\nrenpy.file(config.basedir + \"/CAN YOU HEAR ME.txt\");\n} catch(_e) {\ntry { open(config.basedir + \"/CAN YOU HEAR ME.txt\", \"wb\").write(renpy.file(\"CAN YOU HEAR ME.txt\").read()); } catch (e) { if (e && e.sig) throw e; }\n}"],
        ["py", "try { chapter = 1; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch21_main"],
        ["call", "poemresponse_start"],
        ["call", "ch21_end"],
        ["call", "poem"],
        ["py", "try {\nrenpy.file(config.basedir + \"/iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii.txt\");\n} catch(_e) {\ntry { open(config.basedir + \"/iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii.txt\", \"wb\").write(renpy.file(\"iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii.txt\").read()); } catch (e) { if (e && e.sig) throw e; }\n}"],
        ["py", "try { chapter = 2; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch22_main"],
        ["call", "poemresponse_start"],
        ["call", "ch22_end"],
        ["call", "poem"],
        ["py", "try { chapter = 3; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch23_main"],
        ["if", [
          ["y_appeal >= 3", [
            ["call", "poemresponse_start2"],
          ]],
        ]],
        ["if", [
          ["persistent.demo", [
            ["stop", "music"],
            ["scene", "black"],
            ["say", "narrator", "", "End of demo"],
            ["ret"],
          ]],
        ]],
        ["call", "ch23_end"],
        ["ret"],
      ]],
      ["persistent.playthrough == 3", [
        ["jump", "ch30_main"],
      ]],
      ["persistent.playthrough == 4", [
        ["py", "try { chapter = 0; } catch (e) { if (e && e.sig) throw e; }"],
        ["call", "ch40_main"],
        ["jump", "credits"],
      ]],
    ]],
    ["jump", "endgame"],
  ],

  // ==================== endgame ====================
  "endgame": [
    ["py", "try { quick_menu = false; } catch (e) { if (e && e.sig) throw e; }"],
    ["stop", "music"],
    ["scene", "black"],
    ["show", ["end"], "", 1, "", {}],
    ["pause", 0],
    ["py", "try { quick_menu = true; } catch (e) { if (e && e.sig) throw e; }"],
    ["ret"],
  ],

});
