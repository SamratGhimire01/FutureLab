# Future Lab: rules for Claude Code in this repo
Personal learning app (one user, macOS, http://localhost:8765). Python 3 stdlib server + one HTML page + data files. See README.md for use.

- The **Update** button runs `git pull --ff-only` here. Updates must never touch the data folder (FUTURELAB_DATA; default `../../FutureLab_data`). They add or fix content; they never reset progress, notes, posts, streak or level.
- The plan is in `curriculum.js`; its progress is under `ml` in progress.json, keyed by week number (old-plan keys `w<week>d<day>` stay untouched). Never renumber or reorder weeks, tasks or gate questions; add new ones at the end. Check an old `progress.json` still loads after any change.
- Daily lessons are in `lessons_1.js`-`lessons_3.js`, links in `links.js`; day progress is under `ml.day["<week>-<day>"]`, by position. Never reorder days, know or build lists. Every weekly checklist item must be ticked by exactly one day.
- Books (`BOOKS`, `BOOK`) and the weekly PostgreSQL task (`PG`) are at the end of `lessons_3.js`. `PG` is added at the end of a day's lists: never change its week or day. PostgreSQL is the only database in the plan. Book text never goes in the repo, only topics and page numbers.
- The PostgreSQL path is in `postgres.js`: levels m (must), g (good), r (recognise). Never rename a topic id or reorder its know or links list; progress is under `ml.day["pg-<id>"]`. `/pgdocs/` serves only plain file names from the local PostgreSQL manual.
- Keep screens calm: 6 menu items, one main action per screen, one step at a time on a day page. New things go inside an existing tab or step, not in the menu or on Today.
- Every release: bump `VERSION`, add a `CHANGELOG.md` entry.
- Personal plan details (career, profile, paper team) go in the git-ignored `private.local.js`. The repos are public by the owner's choice (for his GitHub streak): never commit secrets or personal details; commit with the GitHub noreply email so the streak counts.
- Private files are git-ignored (`progress.json*`, `*.local.json`, `Future Lab.app/`, `server.log`). Do not commit them. No secrets or telemetry.
- LinkedIn: drafts only, from the user's own notes, real screenshots only. No auto-posting.
- No pirated books or links to them. Legal sources only.
- Check every URL in `curriculum.js` and `links.js` before changing it.
- Test in a browser before saying done; say what you could not verify.
