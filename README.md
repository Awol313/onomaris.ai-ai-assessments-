# OnoLiteracy Assessment Center

Original Onomaris.ai beta assessment source. This repository holds the standalone prototype; the main company site's integrated Netlify preview is maintained separately. It is not a replacement for the company website.

## Run locally

Serve this directory with `python3 -m http.server 8000` and open `http://localhost:8000/`. No build step, dependency installation, sign-up, API key, or server is required. The app also opens directly from index.html. All answers remain in browser memory. The consultation button goes to the company contact page; answers are not transmitted.

## Tracks and scoring

- Individual AI Literacy: 15 original workplace knowledge-check scenarios; five pillars informed by U.S. Department of Labor TEN 07-25 (Feb 13, 2026). Equal weights; correct / 15 × 100. This is not the observed-competency rubric or a certification.
- Organizational AI Readiness: 15 self-reported practices in five dimensions, scored 0–3. Unknown answers withhold the relevant dimension and overall score. Governance flags are independent of aggregate score. The proposed methodology is pending pilot validation.

## Files

- index.html — prototype shell
- styles.css — branded design and responsive layout
- assessment.js — question bank, scoring, flows and results
- assets/ — existing Onomaris.ai logo, Inter font assets and Open Font License

The prototype is deliberately noindex. Production integration must retain the live site's navigation, contact redirect, canonical URLs and metadata, and offer dedicated indexable assessment pages, without introducing data collection. Netlify Agent Runner is preparing that integration in the existing contact-page improvement session. Do not attach this standalone repository to the live company site as its entire publish directory.

Brand: Onomaris.ai; navy #1A2B4A, blue #0066FF and Inter. Original assessment content and app are Onomaris.ai materials; the font is supplied under its separately included SIL Open Font License. No third-party question bank is used.
