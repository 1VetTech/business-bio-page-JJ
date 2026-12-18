# ERIC C. JAMES ("JJ") ★ 1VETTECH COMMAND HUB

Multi-page web application for **1VetTech Infrastructure LLC** & **Eric C. James ("JJ")** (SFC, Ret. • CompTIA Network+ • LaGrange, GA).

## Project Structure

- `index.html` — Command Hub overview with direct launch cards & quick tools for all modules.
- `bio.html` — Executive bio, service timeline, 1VetTech pillars, field tools, Network Warrior Radio (11 tracks), and interactive 7-Layer OSI stack.
- `jeopardy.html` — Standalone four-seat Network+ Cyber Jeopardy game with selectable characters, timed clues, rebounds, and special rounds.
- `tycoon.html` — **1VetTech Topology Tycoon** (40-space board game for 2–4 local players with Network+ & Roll Tide trivia, Sys-Use & 1VetTech Ads cards, and DHCP / VLAN study notes).
- `ejpt.html` — **eJPT v2 Command Hub** (5-step engagement flow, study roadmap generator, 24-skill checklist tracker, open-book command cheat sheet, and exam host/credential log).
- `spanish.html` — **¡HolaMundo! Spanish Lab** (five beginner modules covering greetings, introductions, directions, everyday needs, and ordering food, with grammar/pronunciation guidance, speech playback, optional browser speech recognition, conversation practice, quizzes, and a 3x3 town mini-map).
- `defender-hunter.html` — **Defender Hunter Tool** overview with AI + human monitoring workflow.
- `delivery.html` — **2 Boses Delivery Service** rates ($150 in-town, +$150 out-of-town, $300 appliance removal) and logo switcher.
- `ads.html` — Official 1VetTech advertisement embed.
- `admin.html` — Creator-only admin panel shell (`assets/admin.js`).
- `assets/site.css` — Shared styling, dark/light theme support, and responsive layout.
- `assets/site.js` — Shared navigation, theme toggle, PIN-locked Private Ops & Calendar drawer, and radio player.
- `assets/jeopardy/` — Standalone Jeopardy game logic, styling, contestant portraits, and soundtrack.
- `assets/tycoon.js`, `assets/ejpt.js`, `assets/spanish.js`, `assets/admin.js` — Module scripts.
- `media/` — Drop local audio/video files (`t01.mp4`–`t11.mp4`, `verify.mp4`, `osi.mp4`) here for local playback.

## Testing Locally in VS Code

1. Open the `1vettech-command-hub` folder in **VS Code**.
2. Start a local static server (e.g., **Live Server** extension or run `python -m http.server 8080` in the VS Code terminal).
3. Open `http://localhost:8080/index.html` and test every navigation link across pages.
4. Once verified, stage, commit, and push to GitHub.
