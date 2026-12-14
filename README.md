# RW Lab — SAT Reading & Writing

Static site (no build). Vercel serves the repo root.

- `index.html` — app
- `lessons/<id>.html` — video lessons (scenes + EN/KO/ZH subtitles)
- `lessons/<id>.narr.json` — narration text extracted from the lesson (generated)
- `audio/<id>.<lang>.json` + `audio/<id>/<lang>/<n>.mp3` — recorded narration (generated)

If a lesson has no recorded audio for a language, the player falls back to the device voice.

## Generate narration (Google Chirp 3 HD)
GitHub → Actions → **Generate lesson audio** → Run workflow (lessons `all`, langs `en,ko,zh`).
Needs either repository variables `GCP_WIF_PROVIDER`, `GCP_SA_EMAIL`, `GCP_PROJECT_ID` (same as TeensMBA)
or a secret `GOOGLE_TTS_API_KEY`.

## AI tutor ("Ask AI")
`api/ask.js` is a Vercel serverless function that answers student questions with the Claude API.
Set these in Vercel → Project → Settings → Environment Variables, then redeploy:
- `ANTHROPIC_API_KEY` (required) — without it the button shows "not connected yet".
- `TUTOR_MODEL` (optional, default `claude-sonnet-5-5`) · `TUTOR_HOURLY_LIMIT` (optional, per IP, default 30).
The browser also caps each student at 40 questions a day. Set a monthly spend limit in the Anthropic Console as the hard stop.

## Lesson textbook
`textbook.html?ids=<lesson ids>&lang=en|ko|zh` shows a printable textbook built from each lesson's slides and narration
(`lessons/<id>.notes.json`). After editing `lessons/src/*.js`, run `node scripts/build_notes.mjs` to rebuild it.
Fonts in `fonts/` are Plus Jakarta Sans (SIL Open Font License, see `fonts/OFL.txt`).

## Design system

Colors, type, spacing, radius and component rules are in `DESIGN.md`; the values are CSS variables in `:root` in `index.html`. Fonts are self-hosted in `fonts/` (Pretendard Variable and Plus Jakarta Sans, both OFL).
