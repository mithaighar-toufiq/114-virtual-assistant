# #114 Virtual Assistant — Intermediate

A chat assistant that runs entirely in your browser — one offline HTML file.

**Honesty note:** This is a **rule-based** assistant (keyword/pattern matching). It is **not AI/ML**, has no model, and makes no network calls. It only understands the fixed commands below.

## Commands
- `time`, `date` / `today`
- `calc 12*8+5` or just `12*8` (safe evaluator: digits and `+ - * / ( ) %` only)
- `add todo buy milk`, `list todos`, `done todo 1`, `clear todos`
- `note <text>`, `list notes`, `clear notes`
- `my name is <name>` (remembered on this device)
- `joke`, `quote`, `coin flip`, `roll dice`
- `convert 100 usd to inr` (fixed demo rate ₹83/$ — not live), `5 km to miles`, `70 kg to lb`
- `help`, greetings, thanks, bye; anything else gets an honest "I did not understand"

## Features
- Chat UI with quick-command chips, Enter to send.
- Todos, notes and your name persist in localStorage.
- Optional voice input (Web Speech Recognition) and spoken replies (`speechSynthesis`) where the browser supports them, with graceful fallback messages.
- Validation/empty-input handling; clear chat & data button.

## Run
Open `index.html` in any browser (works from `file://`, fully offline; voice features depend on browser support and mic permission).

## Tech
Vanilla HTML/CSS/JavaScript, Web Speech API (optional), localStorage.

## Limits
- No general knowledge, no web search, no real conversation understanding.
- Currency conversion uses a fixed demo rate, not a live rate.

Built by MITHAIGHAR TOUFIQ
