# RW Lab design system

For: teenagers (about 14–18) studying for the digital SAT Reading and Writing on their own, often on a phone, in English, Korean or Chinese.
Feeling: **calm and simple — a quiet desk, not a game.** White surfaces, one blue, thin borders, almost no decoration. Rewards (streak, level, completion) are small and never interrupt studying.

All values live as CSS variables in `:root` in `index.html`. Pages use the names, never raw values.

## Color

| Token | Value | Role |
|---|---|---|
| `--ink` | #16213a | Main text, headings |
| `--n700` | #3b4766 | Secondary headings, strong labels |
| `--mut` | #5d6880 | Secondary text, captions (5.6:1 on white) |
| `--n400` | #9aa5bd | Disabled, decorative only — never text |
| `--n300` / `--line` | #c9d1e0 / #dfe4ee | Strong / normal borders |
| `--n100` | #eef1f7 | Hover fill, track of progress bars |
| `--bg` | #f5f7fb | Page background |
| `--card` | #ffffff | Cards, panels |
| `--navy` | #14224d | Dark surfaces: hero, lesson player, tutor header |
| `--pri` | #2447b8 | **The one action color**: primary buttons, links, current step, selection (7.6:1 with white) |
| `--pri-h` | #1b3896 | Hover/pressed of primary |
| `--pri2` | #e9eeff | Soft primary fill: selected row, chips, highlights |
| `--pri-200` | #c9d6ff | Primary borders, the "pop" shadow |
| `--acc` | #ffd34d | **Accent, rewards only**: XP, streaks, "you are here", CTA on navy. Text on it is always `--ink` |
| `--acc-ink` / `--acc-bg` | #8a5a00 / #fff6d6 | Accent as text / as a soft fill |
| `--ok` / `--okbg` | #12805c / #e4f6ee | Correct, mastered |
| `--bad` / `--badbg` | #b83232 / #fdeaea | Wrong, needs work |
| `--warn` / `--warnbg` | #a26a00 / #fff4d9 | Caution, due for review |

All course units use the same primary blue for their icon and progress ring (`UMETA`); units are told apart by number and icon, not color.
No gradients anywhere in the app UI. The home hero is a plain white card; navy is only for the lesson player and the landing-page banner.

## Typography

| Family | Use |
|---|---|
| `--font-ui` Pretendard Variable (self-hosted, OFL), system Chinese fonts as fallback | All interface text in every language |
| `--font-display` Plus Jakarta Sans (self-hosted, OFL) → Pretendard | h1–h3, logo, big numbers. Korean/Chinese characters fall through to Pretendard |
| `--font-read` Georgia (system serif) | **Reading passages and answer choices only**, so practice looks like the test |

Scale (8 sizes): `--fs-xs` 12 · `--fs-sm` 14 · `--fs-md` 16 (body) · `--fs-lg` 18 (passages) · `--fs-xl` 20 · `--fs-2xl` 24 · `--fs-3xl` 30 · `--fs-4xl` 40.
Weights: 400 body, 600 labels/buttons, 700 headings and big numbers. Nothing heavier than 700.
Line height 1.6 for body, 1.7 for passages, 1.2–1.3 for headings. Passages are held to about 68 characters per line (`--read`).

## Spacing and layout

4-based scale: `--s1` 4 · `--s2` 8 · `--s3` 12 · `--s4` 16 · `--s5` 24 · `--s6` 32 · `--s7` 48 · `--s8` 64.
Content width `--wrap` 1120px. Sections are separated by 32–48px; cards have 16–24px padding.
Mobile: bottom tab bar (Home, Course, Practice tests, Vocabulary); touch targets at least 44px.

## Shape and depth

Radius: `--r-sm` 6 (tags, small chips) · `--r-md` 10 (buttons, inputs, answer choices) · `--r-lg` 16 (cards) · `--r-xl` 24 (hero, big panels) · `--r-pill` (step chips, status pills).
Shadows: `--sh-1` for resting cards, `--sh-2` for popovers and the tutor panel.
Cards have no shadow, only a 1px border. The current item is marked with a `--pri` or `--pri-200` border, not with a shadow. Hover changes border or fill color; nothing moves or lifts. Motion is limited to short fades, and is off when the device asks for reduced motion.

## Components

- **Buttons** — primary: `--pri` fill, white text; secondary: white, `--line` border, `--ink` text; quiet: text only in `--pri`. Hover darkens (`--pri-h`) or fills `--n100`; disabled is 45% opacity; focus shows `--focus` (white gap + 2px primary ring) on every interactive element.
- **Answer choices** — full-width rows, letter badge A–D, cross-out button at the right; selected = `--pri` border + `--pri2` fill; correct/wrong use the status pairs.
- **Cards** — white, `--line` border, `--r-lg`, `--sh-1`.
- **Navigation** — top bar with logo, four menu items, Ask AI (navy pill), language, Help, Sign up; mobile swaps the menu for a bottom tab bar.
- **Progress** — rings for topics/units, thin bars for streaks and vocab; filled part `--pri` (or `--ok` when mastered), track `--n100`.
- **Lesson player** — navy frame: slide, caption strip below it, thin bar, one control row, chapter chips.
- **Ask AI** — header button, ask bar under each lesson, right-side panel with `--sh-2`.

## Imagery and icons

- One icon set: the inline SVG icons in `ICN` (24px grid, 1.8 stroke, round caps), colored with `currentColor`.
- No emoji as icons or labels. The only ones left are small reward marks: streak 🔥, completion 🎉, mastery levels 🌱🌿🌳🏆, badges 🏅🔒, and the Bluebook-style test markers 📍🔖. Vocabulary memory aids keep their emoji because the picture is the content.
- Lesson slides are drawn with HTML/CSS, not photos. No stock photos, no illustrations of real people.
