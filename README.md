# TMHKhanAcademyArchive

Archive of TMH / mohidmirza's Khan Academy presence, saved 2026-12-30 before Khan Academy retires social features (read-only Jan 6, 2027; discussions deleted Feb 24, 2027).

Profile: https://www.khanacademy.org/profile/mohidmirza/ (joined 2016-07-15T14:59:14.65776Z, 414927 points)

Bio: Founder of Accelerated Logic AI, a startup dedicated to give everyone the ability to use powerful AI systems. Search it up on Google!

## Contents
- `veyren-khan.html` — Veyren: Arena Khan Academy edition (raw: https://raw.githubusercontent.com/AcceleratedLogicAI/TMHKhanAcademyArchive/main/veyren-khan.html)
- `ka-comments-part-*.json` + `ka-comments-index.json` / `ka-comments.md` (split for GitHub size limits) — all 3447 of Mirza's posts with timestamp + votes: {'replies': 2431, 'comments': 927, 'questions': 38, 'answers': 49, 'projectquestions': 2}. Date range 2021-05-08T16:26:05.582348Z to 2026-12-30T16:31:42.892633Z. No missing timestamp/votes/content fields.
- `data/threads-part-*.json` + `data/threads-index.json` — 1683 threads (split from threads.json for GitHub size limits; concatenate `threads` arrays in part order) containing his posts, with 9531 replies (author, profile link, timestamp, votes, text).
- `programs/` + `programs-index.json/.md` — 1067 distinct programs he commented on (1086 distinct content items incl. videos/articles); code saved for 941, rest deleted/inaccessible (listed in index errors).
- `my-programs/` + `data/my-profile.json` — his own 634 programs, code for all 634, 1690 total votes on them, bio/points/badges/statistics.
- `data/profiles-index.json` — 1080 people encountered (thread/program authors) with profile links.
- `index.html` — browsable index.

## Method / limits
Public Khan Academy GraphQL (safelisted queries via bhavjitChauhan/khan-api mirror), exhaustive cursor pagination, rate-limited, no login. Counts verified against profile statistics {'__typename': 'UserStatistics', 'answers': 49, 'comments': 927, 'projectanswers': 0, 'projectquestions': 2, 'questions': 38, 'replies': 2431, 'votes': 4224} (replies statistic read 2432 during archiving, 2431 at final check, matching the 2431 archived). Critique/eval/clarification feedback types checked: 0. For 667 threads where Mirza replied to someone else's post, the parent post text was not returned by the public API (null); all replies, the focus program, and the parent author's profile link are preserved. Spin-off listing query returned backend errors; spin-off counts per program are preserved. Profile screenshot not captured (no browser session used); bio/avatar/points/badges are in data/my-profile.json.
