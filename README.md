# GET EdTech — AI Learning Hub
Static, dependency-free resource site for the 150-minute ENSAA BUA session. Four primary routes, eight detailed labs, optional final challenge, 37 tool entries, 56 prompts, 17 resources, two roadmaps and downloadable student pack. No competition, prizes, ranking, signup, backend, analytics or AI API. Progress and theme are browser-local. Challenge notes are ephemeral unless downloaded.

## Run locally
From this folder: `pّّthon -m http.server 8000` then open `http://localhost:8000/`. Do not double-click index.html (JSON loading requires HTTP).

## Deploy to Vercel
1. Create a Git repository containing the contents of this folder at its root.
2. Import it into Vercel as a new project. Select Framework Preset: Other. Leave build/install commands empty; publish the repository root (output directory `.` if requested). No environment variables required.
3. Verify the public URL, four navigation routes, downloads and mobile layout. Generate the presentation QR code only after the URL is confirmed.

No deployment has been performed. The original English PDF is reused; its final exercise is a self-assessment, not a competition. External tool access, plans, links and AI outputs are not verified by local tests. Replace the synthetic fruit dataset if you want another classification task. Content files are in `content/`, student-only exercise files in `materials/`. No instructor answer keys included.
