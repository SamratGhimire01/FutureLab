# Future Lab: rules for Claude Code in this repo
Personal learning app (one user, macOS, http://localhost:8765). Python 3 stdlib server + one HTML page + data files. See CLAUDE_PROMPT.md for the setup steps and README.md for use.

- The **Update** button runs `git pull --ff-only` here. Updates must never touch the data folder (FUTURELAB_DATA; default `../../FutureLab_data`). They add or fix content; they never reset progress, notes, posts, streak or level.
- The plan is in `curriculum.js`; its progress is under `ml` in progress.json, keyed by week number (old-plan keys `w<week>d<day>` stay untouched). Never renumber or reorder weeks, tasks or gate questions; add new ones at the end. Check an old `progress.json` still loads after any change.
- Every release: bump `VERSION`, add a `CHANGELOG.md` entry.
- Personal plan details (career, profile, paper team) go in the git-ignored `private.local.js`. Answer keys (`archive/*/answers.json`) are never served. The repos are public by the owner's choice (for his GitHub streak): never commit secrets or personal details; commit with the GitHub noreply email so the streak counts.
- Private files are git-ignored (`progress.json*`, `*.local.json`, `Future Lab.app/`, `server.log`). Do not commit them. No secrets or telemetry.
- LinkedIn: drafts only, from the user's own notes, real screenshots only. No auto-posting.
- No pirated books or links to them. Legal sources only.
- Check every URL in `curriculum.js` before changing it.
- Test in a browser before saying done; say what you could not verify.
