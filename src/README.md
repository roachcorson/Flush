# Flush source and build kit

The game files in the repo root (Flush.html and the hashed js/css) are build output. This folder is what builds them.

## Layout (restore to /home/claude, same names)
- w/integrate.py   reads v46.html and applies count-checked string edits, inserting the .js modules, writes w/index.html
- w/*.js, newcl_128.json   modules and data the build inserts
- clubs/heads.js, logo/*.svg, snd/clips.json   assets the build reads
- bag/ (bag.b64, patch.b64, patch.txt, cab3/*.b64)   headcover pictures and the patch position the build swaps in
- ui/final/ui.css, ui/final/ui.js   the navy look
- w/lab_edit.py   The Lab's ground redesign, run partway through integrate.py
- w/bot.js   test hook the regression scripts insert (empty is fine)
- the build also writes to /home/claude/out/site and /home/claude/range (make these folders if missing)
- v46.html   the build base. Never delete it.
- v110_claude.html   source of the "Flush has moved" banner for the Claude copy. Never delete it.
- w/split.py, w/make_claude.py, w/deploy.sh   split the build into hashed files, make the Claude copy, push to GitHub
- w/shot.py and the other .py files   headless-Chrome regression tests (pt, er, tee2, putb, cmp_l, vis9, fl, vw2, vw3, fl_lab, lab_chk)
- w/links.js   the links ground (see LINKS.md); w/bot.js holds the links test holes for the test copy
- w/rig.py, w/sea_same.py, w/sea_px.py   Seaside, bi must not change: physics fingerprint and ground pictures, checked against sea_ref.txt and px_ref.txt
- w/courses.js, w/links_courses.js (made by w/mkcourses.py), links/ (hole JSON files, holetest.py)   the three courses; restore src/links to /home/claude/links
- w/co_flow.py, w/co_play.py   course picker, rounds, weeklies and boards; bot rounds of a whole course
- w/lk_*.py   links checks: roll table, pot bunkers, fescue and gusts, wind, pictures, mesh size

## Build
    cd /home/claude/w && python3 mkcourses.py          # writes links_courses.js from /home/claude/links/*.json
    cd /home/claude/w && python3 integrate.py        # writes index.html
    ./deploy.sh "message"                            # split, commit, push

New edits go at the END of integrate.py, just before the line that writes index.html.

## Rules for the game
- Full graphics get no compromises for older phones; any trimming goes into Light mode only.
- Test across all nine holes and modes before publishing; friends play it.
- Run the regression suite once per batch before publishing.
- Anything that touches the course engine: run w/sea_same.py and w/sea_px.py first; Seaside, bi must stay bit for bit the same.
