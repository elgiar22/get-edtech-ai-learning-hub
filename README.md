# GET EdTech — AI Learning Hub

Practical workspace for **AI Literacy & Tools for Learning · ENSAA BUA**, a 150-minute online session. The static hub has five ordered labs with 55 minutes of guided practice. The tools, prompts and resource directories read from the JSON files in `content/`. Lab checklists and the theme stay in browser storage. The hub uses no accounts, backend, analytics or AI API.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open [http://localhost:8000/](http://localhost:8000/). Use HTTP so the browser can load the JSON files.

| Lab | Mode | Guided time |
| --- | --- | ---: |
| Train Your First AI Model | Instructor Demo | 5 min |
| AI Personal Assistant & Automation | Instructor Demo | 10 min |
| AI Personal Tutor | Student Hands-on | 10 min |
| AI Study & Productivity | Student Hands-on | 15 min |
| AI Research & Verification | Student Hands-on | 15 min |

Students can view the demonstrations on a phone. A desktop browser is preferable to train the fruit model independently. The live research activity checks one original source. Scheduling and Deep Research are optional and depend on the external account.

## Bookmarks and progress

Current lab links use named slugs such as `#lab/personal-tutor`. The previous numeric links show a message and open their corresponding revised lab or optional practice. The old challenge link opens the teach-back activity in Learning Resources.

Existing lab checkboxes with equivalent outcomes are copied into `get-edtech:lab-progress-v2` on first use. New outcomes need to be checked after completion. Original browser keys are retained. Completion is based on the current lab checklist and is specific to the browser and origin.

## Update student downloads

Lab 01 uses the [Fruits Dataset — Apple vs Banana](materials/fruit-dataset.zip) for the instructor demo. The [Pets Dataset — Cat vs Dog](materials/pets-dataset.zip) is optional independent practice. Each ZIP has 52 real photographs sourced through [Google Open Images V7](https://storage.googleapis.com/openimages/web/download_v7.html), with 20 training and six test photos per class. Start a fresh image project when switching datasets or trying the four-class challenge. Each ZIP includes `sources.csv` with credits, original photo pages, CC BY 2.0 license links and processing disclosures. Keep the relevant inventory with redistributed copies.

Edit `materials/ai-for-learning.txt` for the study document and the relevant JSON for the Starter Pack. To regenerate the PDFs and ZIP with ReportLab installed in your Python environment, run `python3 scripts/build_materials.py`. The script checks both approved dataset ZIPs before writing any downloads and includes those exact ZIPs in the Starter Pack. Reopen the PDFs to check pagination and check the ZIP contents after any change. The original lecture URL continues to serve the updated AI study guide. The temperature CSV is a legacy sample kept for existing direct links and is outside the current workbook.

## Hosting

The current production site is [on Vercel](https://get-edtech-ai-learning-hub.vercel.app/). The repository is a static site with the Other preset, no build step and no environment variables. Publish the repository root for the existing configuration. The checked-in `vercel.json` defines clean URLs and response headers. Confirm the four hash routes, one legacy bookmark, downloads and mobile behavior in a release preview before production approval.
