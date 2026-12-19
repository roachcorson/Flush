# Links courses: approved design (Dec 2026)

Two new 9-hole links courses, separate from Seaside, bi. One takes its inspiration from Scottish links, the other from Irish links. Names are still to be decided.

## Shared links features (built once, used by both courses)
- Firm, fast turf with much longer rollout after landing, so bump-and-run is a real option.
- Stronger, gustier wind. Wind is the main hazard, and there are no trees to shelter in.
- Deep pot bunkers. Sometimes the only way out is sideways or backwards.
- Tall fescue rough that is hard to escape.
- Blind shots over dunes, each with a marker post to aim at.
- No trees.
- Seaside, bi must keep playing exactly as it does now.

## Course 1: Scottish style (flatter, pot-bunkered, strategic), par 36
1. Valley of Sin finish, par 4 (after St Andrews 18): wide fairway, deep hollow in front of the green.
2. Road Hole, par 4 (after St Andrews 17): blind tee shot over sheds, road behind the green, pot bunker eating into it.
3. Postage Stamp, short par 3 (after Royal Troon 8): tiny green ringed by bunkers.
4. Hogan's Alley, par 5 (after Carnoustie 6): out of bounds tight down the left, bunkers in the middle of the fairway.
5. Alps, par 4 (after Prestwick 17): blind approach over a big dune to a green behind a bunker.
6. Lighthouse hole, par 4 (after Turnberry 9): tee on rocks by a lighthouse, carry over the sea.
7. High In, par 3 (after St Andrews 11): sloping green, deep bunker short and another long.
8. Spectacles, par 5 (after Carnoustie 14): twin bunkers set into a ridge on the second shot.
9. Burn finish, par 4 (after Carnoustie 18): a winding burn crosses the fairway twice in front of the green.

## Course 2: Irish style (big dunes, cliffs, sea views), par 36
1. Dunes opener, par 4 (after Royal County Down 1): fairway threaded between tall dunes.
2. Klondyke, par 5 (after Lahinch 4): blind second shot over a giant dune.
3. Dell, par 3 (after Lahinch 5): green hidden between two dunes, only a marker stone visible.
4. Cliff edge, par 4 (after Ballybunion 11): fairway tumbling down to the sea, green on the edge.
5. Mountain view, par 4 (after Royal County Down 9): blind drive, then a view across to a mountain backdrop.
6. Calamity Corner, par 3 (after Royal Portrush 16): long carry over a deep chasm to a green on a ledge.
7. White Rocks, par 4 (after Royal Portrush 5): dogleg along the shore, green right above the beach.
8. Headland, par 5 (after Old Head of Kinsale): cliffs and the Atlantic down the whole left side.
9. Clubhouse finish, par 4: closing hole into a big amphitheatre of dunes.

## Leaderboards and weekly challenges
Each course gets its own weekly 9-hole challenge and leaderboard alongside Seaside, bi. All three run every week.

## Build order (check back with the user after each step)
1. Links ground: firm turf and rollout, fescue lie, pot bunkers, stronger wind.
2. Scottish course: build and play through the nine holes one by one, with screenshots for the user.
3. Leaderboard and weekly challenge for the Scottish course, then the full regression suite and one publish.
4. Repeat for the Irish course.

## Step 1 status: links ground built and published on its own (Dec 19 2026), since it changes the ground shader. No links hole is in the game yet
Everything lives in `w/links.js`, plus small switches in `engine.js`, `play.js`, `prep.js` and patches at the end of `integrate.py`.
A hole drawn with `lk:1` plays as links. Seaside, bi is untouched: `w/sea_same.py` (about 11,800 shots, ground, lies, aim)
and `w/sea_px.py` (54 ground pictures, Full and Light, swing and aerial) match `sea_ref.txt` and `px_ref.txt` bit for bit.
- Turf (`LKT` in links.js): everything runs out about 2.2 to 2.5 times as far as at Seaside, bi on flat fairway. Driver rolls 45 yd (19 at Seaside),
  7-iron 20 (8), knockdown 7-iron 24 (10), low 50° chip 27 (11). Greens take full shots firmly (7-iron releases 12 yd, 8 at Seaside) but putt at the usual pace.
- Fescue (`fescue` lie): starts 3 to 6 yd past the first cut with a wandering edge, after a thin strip of links rough (−10 to 15%).
  Base −28 to 38%, plus a snag by club (`SNAG`): wedge −35%, 7-iron −47%, driver −77%, so the best way out is about 90 yd with a 9 or 7-iron.
  Balls landing in it stop dead. The walking path stays clear. The game picks the club that gets furthest and aims no further than that.
- Pot bunkers (outline 3 in the hole data): drawn 2.16 times life size (`PSZ`) so they sit right next to the game's big ball and club
  (the user found 5 m pots far too small, then asked for 1.8 times life size plus 20%), so about 10 m across at size .85, and dug
  3 m deep (the depth in the hole data: use 3 for every pot unless a hole needs something special; the user chose 3 m after 3.6 m
  shut out about half the balls). Sheer stacked-turf face toward the green, steep sides, a sand slope at the back, floor running down
  to the face. Lie −18 to 23%. Low shots stop at the face (never pass through: `lk_pot.py`). Of about 300 balls finishing in the test
  fairway pot (`lk_pot2.py`), 42% are shut out forward, 6% need the Mcflopper and 52% get out with a wedge; greenside 38 / 15 / 47%.
  By floor area (`lk_potarea.py`) 30% of a pot shuts you out: balls tend to run down to the face, so more of them finish there. The game hands you the 58°, or the Mcflopper when only that clears. Drawn from a table of pots (uniform PT: position, depth and the tilt of the ground round it) so the sand line is level;
  the mesh is finer round pots (0.25 m Full, 0.5 m Light). Holes with many pots get a bigger mesh: run `lk_perf.py` on each new hole.
- Wind: Light 16 to 25 km/h, Strong 27 to 38 km/h for the hole (Seaside: 7 to 16, 18 to 31). Each shot gets its own gust or lull,
  about −25% to +30% and up to 14° off, fixed for that stroke (switching views cannot re-roll it). Off stays off. The user chose this.
- No trees on links holes; fescue tufts instead (Full only, like Seaside's).
- New wording, for the user to confirm: lie box "Pot" and "Fescue"; "Shot 2, from the fescue", "from a pot bunker"; "In the fescue", "In a pot bunker";
  tips "Fescue. Long clubs snag in it: this one takes about X% off, a 58° wedge about Y%.",
  "Pot bunker. A wedge clears the face from here. This lie takes about X% off.",
  "Pot bunker, close to the face. Only a Mcflopper gets over it from here. This lie takes about X% off.",
  "Pot bunker, right under the face. No club gets over it toward your aim from here, so play out sideways or backwards."
- The test holes `flat` and `lab` live in `w/bot.js` (test copy only). `lk_show.py` takes pictures, `lk_roll.py` the roll table.
- The ground shader changed (links only), so it was published on its own, before the Scottish course. Pot faces are drawn only inside a pot's
  edge, unless the ground there is steep (fixed a dark squiggle the user spotted just outside a pot's near rim).
- Next: step 2, the Scottish course, hole by hole with screenshots (check back first).

## Steps 2 to 5 (done in one go at the user's request, Dec 19 2026)
### Course features (published on their own, since they touch the ground shader and the sprite sheet)
All switched on only by a hole's own data:
- `post: [[x,z]]` marker posts for blind shots; `stone: [[x,z,h]]` a white marker stone; `shed: [[x,z]]` railway sheds; `mtn: [[x,z,h]]` far hills.
- `ob: [[[x,z],...]]` out-of-bounds lines (OB on the left walking from the first point to the last), white stakes every 20 m, a white dashed
  line on the map; a ball that stops OB is a one-shot penalty and a drop back on the line of flight.
- `road: [[x,z,halfwidth_m]]` a road that plays as its own firm, fast lie ("On the road") and is drawn as paving.
- `burn: [polygon]` narrow water with low, steep, grassy banks and no beach. `wr: 1` chalk-white cliffs and rocks.
- The links pictures are painted on the sprite sheet only while a links course is played, so Seaside, bi's mipmaps are untouched.
- Three courses: `w/courses.js` (COURSES, setCourse, records, the links weekly wind, the course picker) and `w/links_courses.js`,
  written by `w/mkcourses.py` from `/home/claude/links/sc1..9.json` and `ir1..9.json` (restore src/links there; `--only sc` or `--only none`).
  Seaside, bi keeps its save keys (co, cn, cb, cr, wk) and board (w<week>); links courses use co_sc/co_ir, rec.sc/rec.ir, wk_sc/wk_ir and
  boards wsc<week>/wir<week>. The links weekly round has a light wind that is the same for everyone (seeded by week, hole and stroke).
- `w/sea_px.py` now reseeds Math.random when the 3D view starts (the rough's noise texture is random, so load time changed it); px_ref.txt was
  regenerated that way from the pre-links build. `w/co_flow.py` checks the three-course flow, `w/co_play.py` plays a whole course with bots.
- `links/holetest.py` tests one hole file on the rig (hole 10).

## Working rules (from the user)
- Design and wording decisions happen in chat first.
- Check back before each step.
- Build in batches and publish once per batch. Risky changes, such as shader work, go out on their own.
- Test carefully, since friends play the live game.
- Keep the look subtle and uncluttered.
- Full graphics targets newer phones with no compromises. Light graphics must run smoothly on older phones.
- Never ask for or handle passwords or the Supabase secret or service keys.

## Status of steps 2 to 5 (Dec 19 2026)
- Step 2, Scottish course: built from `links/sc1..9.json` (par 36, 3,445 yd). Working name "Scottish Links" (tab "Scottish") until the user names it:
  change `n` and `s` for `sc` in `w/courses.js`. Holes: Valley of Sin 362, Road Hole 441 (sheds, road, OB), Postage Stamp 126, Hogan's Alley 559 (OB left),
  Alps 382 (blind, post, Sahara), Lighthouse 441, High In 168, Spectacles 511 (post), Burn 455 (burn twice, OB, clubhouse). Pots sized .3 to .6, depth 3.
- Step 3: its weekly challenge (same pins and wind for everyone; light links wind seeded by week, hole and stroke) and leaderboard tab
  (board wsc<week>). If the Supabase table refuses new board names, cards stay on the phone and the board says so; then allow board values
  like wsc2972 and wir2972 in the table's policy. Published after sea_same, sea_px, co_flow, co_play and the 11 scripts
  (er, tee2, cmp_l and fl now pick Seaside in the new course picker).
- Steps 4 and 5, Irish course: `links/ir1..9.json` (par 36, 3,439 yd), working name "Irish Links"; weekly board wir<week>.
  Holes: Dunes 400, Klondyke 488 (blind, post), Dell 148 (marker stone), Cliff Edge 421, Mountain View 428 (blind, far hills), Calamity 212,
  White Rocks 401 (wr), Headland 521 (lighthouse), Clubhouse 420.
- Bot rounds (co_play.py, no wind): Scottish perfect 32; Irish perfect 34, human-ish 40 to 48. Light mesh 16k to 56k verts a hole.
- Known: marker posts and OB stakes are small at phone size from the tee; the auto lay-up aim can pick a spot just short of water on
  links fairways that run out a lot; the road reads faintly from 30 yd.

