#!/bin/sh
# publish to GitHub Pages: split build, keep only the files this version and the last one use, push
set -e
cd /home/claude/w && python3 split.py >/dev/null
cd /home/claude/flush
prev=$(git show HEAD:Flush.html 2>/dev/null | grep -o '\(game\|assets\)\.[0-9a-f]*\.js\|flush\.[0-9a-f]*\.css' || true)
cp /home/claude/out/site/* .
cur=$(grep -o '\(game\|assets\)\.[0-9a-f]*\.js\|flush\.[0-9a-f]*\.css' Flush.html)
for f in game.*.js assets.*.js flush.*.css; do [ -e "$f" ] || continue; echo "$cur $prev" | grep -qw "$f" || git rm -q --cached "$f" 2>/dev/null || true; echo "$cur $prev" | grep -qw "$f" || rm -f "$f"; done
git add -A
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "${1:-Update}" || { echo nothing to commit; exit 0; }
git -c push.negotiate=true push origin HEAD:main 2>&1 | tail -1
ls -la | grep -v '^d'
