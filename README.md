# GET EdTech — AI Learning Hub

A static study hub for **AI Literacy & Tools for Learning · ENSAA BUA**. The Workshop Path provides five guided activities over 55 minutes within the 150-minute session. The Complete Learning Hub includes eight independent labs, a Final Challenge, and specialist guides for Gemini Notebook, medical and nursing research, Personal Assistant & Automation, and Deep Research.

## Run locally

From the checkout root, run `python3 -m http.server 8000` and open [http://localhost:8000/](http://localhost:8000/). The site uses the browser’s Fetch API to load its JSON sources. It has no runtime package installation.

| Workshop activity | Mode | Time |
| --- | --- | ---: |
| Train Your First AI Model | Instructor demonstration | 5 min |
| Personal Assistant & Automation | Instructor demonstration | 10 min |
| AI Personal Tutor | Student hands-on | 10 min |
| AI Study & Productivity | Student hands-on | 15 min |
| Research & Verification | Student hands-on | 15 min |

Use the named workshop lab, permitted materials, and the documented manual alternatives when an external feature is unavailable. External AI tools, calendars, and PubMed run and store their own actions. The hub displays instructions and downloads.

## Content and bookmarks

- `content/labs.json` contains the five guided activities. `content/extended-labs.json` contains all eight original labs and their extended exercises.
- `content/prompts.json` contains canonical templates, verified checking instructions, and original or workshop short versions where applicable. Seven workshop lab placements reuse exact short text by reference.
- `content/topics.json` contains the specialist guides and links to their prompts. Toolkit, resources, roadmaps and challenge content use their own JSON files.
- Existing named workshop lab links still open the same activity. Numeric lab bookmarks resolve to their original subjects. `#challenge` opens the independent Final Challenge. Existing resource anchors and download paths are supported.
- Progress is browser-local. Workshop progress retains `get-edtech:lab-progress-v2` and imports equivalent old checks when needed. Independent labs, roadmaps and practice reuse their original checklist keys. Each prompt draft is saved in browser storage under its stable prompt ID. Reset removes that draft. When browser storage is blocked, edits last until the page is closed or reloaded. Use fictional or public examples and keep sensitive patient or personal information out of the editor.

## Regenerate downloads

Use Python 3 and ReportLab 5.1.2 for the verified build environment. Install ReportLab into a virtual environment and run:

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install 'reportlab==5.1.2'
python scripts/build_materials.py
```

The complete Starter Pack stays at the original PDF and ZIP paths. The Workshop Quick Start has its own PDF and editable Markdown. The generator builds instructor and specialist handouts, the research walkthrough, and an offline ZIP containing both paths, worksheets, prompt notes and generated JSON mirrors. Reopen the PDFs and check the nested ZIP materials after generation.

Release-ready files use the canonical public origin. For a temporary validation copy, supply a plain HTTPS origin and a separate output directory outside the checkout. HTTP is accepted only for loopback testing.

```bash
python scripts/build_materials.py --base-url https://your-preview.vercel.app --output-dir /tmp/get-edtech-preview-materials
```

Use a clean origin with no path, credentials, sharing or bypass token, query, or fragment. Before promoting the canonical files, test each embedded site link by changing only its origin to the approved Preview. Keep its path, query and fragment. Authenticate in the test browser if needed. Recheck the same canonical links publicly after production approval and deployment.

The handbook has a linked contents page, chapter bookmarks, and a link back to contents. The handbook and Workshop Quick Start declare their document language and title. ReportLab output here lacks a full structure tag tree. Use the web pages or editable Markdown for structured reading. PDF accessibility compliance has not been validated.

Both approved datasets contain 52 real Google Open Images photographs, with 20 training and six held-out photos per class. Each includes traceable authorship, original photo and CC BY 2.0 license links, and processing disclosures. The build verifies both approved archive SHA-256 checksums and embeds those exact bytes. Start a fresh project for a new class configuration. The original temperature CSV remains available by its direct URL. The learning activity uses the historical numeric example inline.

## Hosting

The existing Vercel configuration serves the repository root with no build step or environment variables. Run browser, route, link, download, and dataset checks against a local preview before requesting release approval.
