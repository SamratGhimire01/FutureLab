# Future Lab changelog
Rule: updates ADD or FIX content. They never delete or reset your progress, notes or posts (those live in the separate data folder).
Never renumber weeks or days; new content gets new ids at the end.

## 2.2.0
- Simpler: the menu has 6 places (Today, Plan, Progress, Notes, Help, Settings) instead of 14. Calendar, Paper track, Career, Weekly log, ID card, LinkedIn, AI prompts and Resources are tabs inside them. Old links still work.
- Simpler: Today shows the next day to study and one Start button. The numbers moved to Progress.
- Simpler: a day opens one step at a time (Warm-up, Learn, Check, Build, Paper, Finish; gate days have their own steps). Any step can be opened at any time, and the day reopens at the step where you stopped. AI help sits in the step where it is needed.
- Simpler: a week has three tabs (Days, Gate, Log). Long tables and rules are folded.
- New: finishing a day stops and logs the timer. Progress has "Correct today's minutes".
- Fix: a video pauses when you leave it, small grey text is darker, and the menu sits at the bottom on a phone.
- No content was removed. New keys in progress.json: `step` and `seen` inside `ml.day`; everything else is unchanged.

## 2.1.0
- New: a page for every day of all 34 weeks: exact videos (start and end times), exact pages, must-know list, build steps, expected result and time split. All on one screen, with the video or page on the right.
- New: AI help per day (teach me, quiz me, hints only, check my code, gate examiner, links for NotebookLM). It copies a prompt and opens Claude, ChatGPT, DeepSeek or Qwen. No API key; your code is not saved.
- New: Continue button, daily warm-ups from earlier days (unticked points first), day notes in notes.md, one domain page per week from Week 11.
- New: tools/corrupt_paysim.py makes the messy Week 1 file.
- Fix: stopping a timer that ran for more than 4 hours asks how long you really studied.
- Day progress is stored under `ml.day` in progress.json; everything you had before is unchanged.

## 2.0.0
- New content: the Fraud ML plan (34 weeks: 29 core + 5 optional, with a paper track) replaces the 26-week AI engineering plan. The old content and the old setup prompt were deleted; git history before 2.0.0 (commit a67c7a5) still has them.
- New: start date (all dates derive from it), weekly gate with pass/fail per part, roll-over, spaced review, paper track, career view (from a private file), weekly log, LinkedIn drafts per week.
- Removed from the screen with the old content: study room (daily links and videos), Check my code, Books list.
- Your old progress keys are kept untouched; the new plan is stored under `ml` in progress.json.

## 1.1.3
- Docs: README.md and setup_github.sh called the data repo "private". Both repos are public by the owner's choice; the wording now says so and explains the trade-off.
- setup_github.sh with no URL now states plainly that it will CREATE a PUBLIC repo and that anyone will be able to read your progress and notes, before asking y/N. It creates the repo with --public (was --private, which contradicted the setup).
- "Make prompt and copy" tells the two failures apart. A failed server call says so; a blocked clipboard now says "Copy failed" and puts the prompt in a selectable box with a "Select all" button, so a built prompt is never lost.

## 1.1.2
- Fix: the app finds your data folder from any launcher. "Start Future Lab.command" set no FUTURELAB_DATA, so after moving the app folder it fell back to the wrong path and looked like lost progress. The path is now remembered in `data_path.local` (git-ignored, so it stays off the public repo).

## 1.1.1
- Safety: the app refuses to push if a note contains an obvious API key, token or private key (your data repo is public).

## 1.1.0
- Study room: exact links, embedded videos, must-know checklist, finish flow.
- Check my code: one prompt (your code + hidden answer key) for DeepSeek or Qwen in your browser.
- Update button (git, fast-forward only). LinkedIn drafts with picture ideas. GitHub backup of your data.
