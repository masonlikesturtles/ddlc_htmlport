HOW TO RUN: open index.html in Chrome, Edge or Firefox. No server needed.

EDITING THE STORY (no rebuild needed - edit, save, refresh the page):
  story/labels/*.js   the dialogue, one step per line, one file per chapter. A legend of step types is at the top of each file.
  story/00-config.js  characters and their names, music names, starting variables, screen positions.
  story/01-images.js  image names -> files.

CHARACTERS FOLDER:
  characters/ holds the original monika.chr, sayori.chr, natsuki.chr and yuri.chr.
  In Chrome or Edge on a computer: open "[ characters/ ]" (top-left) and choose "link real characters/ folder", then pick
  this characters folder (or the folder containing it). From then on the game reads and writes the real files:
  delete monika.chr in your file manager and the game notices within a second. Restoring works the same way.
  Other browsers and phones can't access real folders, so the same panel uses a virtual characters folder saved in the browser.

Progress and your name are saved in the browser.
Rebuild everything from your own project: python3 tools/build.py path/to/ddlc-renpy-project outdir
