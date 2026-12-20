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

  // ==================== ch10_main ====================
  "ch10_main": [
    ["py", "try { delete_all_saves(); } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { persistent.deleted_saves = true; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { gtext = glitchtext(48); } catch (e) { if (e && e.sig) throw e; }"],
    ["stop", "music"],
    ["py", "try { config.window_hide_transition = null; } catch (e) { if (e && e.sig) throw e; }"],
    ["scene", "bg residential_day"],
    ["py", "try { config.window_hide_transition = Dissolve(.2); } catch (e) { if (e && e.sig) throw e; }"],
    ["play", "music", "t2g"],
    ["play", "music", "t2g2"],
    ["say", "s", "", "[gtext]"],
    ["py", "try { s_name = glitchtext(12); } catch (e) { if (e && e.sig) throw e; }"],
    ["say", "narrator", "", "I see an annoying girl running toward me from the distance, waving her arms in the air like she's totally oblivious to any attention she might draw to herself."],
    ["say", "narrator", "", "That girl is [s_name], my neighbor and good friend since we were children."],
    ["say", "narrator", "", "You know, the kind of friend you'd never see yourself making today, but it just kind of works out because you've known each other for so long?"],
    ["say", "narrator", "", "But if she's going to chase after me like this, I almost feel better off running away."],
    ["say", "narrator", "", "However, I just sigh and idle in front of the crosswalk and let [s_name] catch up to me."],
    ["show", ["sayori", "glitch"], "t11", 2, "", {}],
    ["py", "try { currentpos = get_pos(); } catch (e) { if (e && e.sig) throw e; }\ntry { startpos = currentpos - 0.3; } catch (e) { if (e && e.sig) throw e; }\nif (startpos < 0) {\ntry { startpos = 0; } catch (e) { if (e && e.sig) throw e; }\n}\ntry { track = \"<from \" + str(startpos) + \" to \" + str(currentpos) + \">bgm/2.ogg\"; } catch (e) { if (e && e.sig) throw e; }\ntry { renpy.music.play(track, loop=true); } catch (e) { if (e && e.sig) throw e; }"],
    ["pause", 1.0],
    ["py", "try { gtext = glitchtext(48); } catch (e) { if (e && e.sig) throw e; }"],
    ["say", "s", "", "{cps=60}[gtext]{/cps}{nw}"],
    ["pause", 1.0],
    ["py", "try { gtext = glitchtext(48); } catch (e) { if (e && e.sig) throw e; }"],
    ["say", "s", "", "{cps=60}[gtext]{/cps}{nw}"],
    ["pause", 1.5],
    ["scene", "black"],
    ["py", "try { delete_all_saves(); } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { persistent.playthrough = 2; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { persistent.anticheat = renpy.random.randint(100000, 999999); } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { anticheat = persistent.anticheat; } catch (e) { if (e && e.sig) throw e; }"],
    ["py", "try { renpy.save_persistent(); } catch (e) { if (e && e.sig) throw e; }"],
    ["jump", "ch20_from_ch10"],
  ],

});
