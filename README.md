# Future Lab: fraud ML study plan (34 weeks)

OPEN IT
  Double-click  "Future Lab.app"   or   "Start Future Lab.command"   or go to http://localhost:8765
  Remake the app: bash make_app.sh     Open at login: bash install.sh   (undo: bash install.sh remove)

USE IT
  1. Settings (or Dashboard): set the start date, the Monday after your makeup exams end. All dates follow from it.
  2. Every day: press Continue on the Dashboard. One page per day: warm-up, exact videos (with start and end times) and pages,
     must-know list, build steps, AI prompts and your note. Finishing a day ticks its checklist item.
     "Only if you have time" items are extra. Day 7 is the gate day.
  3. This week: tick the checklist, then take the gate (Pass / Fail per part). Two fails on a part are logged and come back in the next R week.
  4. Sunday: gate, log row, LinkedIn post (the draft is built from your log line).
  Paper track, Career, Weekly log and Rules are in the left menu.

CHANGE THE PLAN
  curriculum.js holds the text. private.local.js (git-ignored, only on your Mac) holds career, master's, profile and paper-team details.
  lessons_1.js (weeks 1-10), lessons_2.js (11-19) and lessons_3.js (20-34) hold the days; links.js holds every video and page.
  tools/corrupt_paysim.py makes the messy Week 1 file. Do not read it before you finish Week 1. If you have your own copy, use that.
  Progress is keyed by week number, so never reorder weeks, tasks or questions; add at the end.

BACK UP TO GITHUB (once; asks before creating a PUBLIC repo "FutureLab-data"; needs: brew install gh)
  PUBLIC is deliberate: each push is a commit, so study days show on your contribution graph. Anyone can also read your notes.
  bash setup_github.sh
  Data folder: FUTURELAB_DATA (or the git-ignored data_path.local): progress.json, notes.md, sop-notes.md, linkedin/ drafts.
