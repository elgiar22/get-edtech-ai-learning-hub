"""Refresh the downloadable PDFs and ZIP from the current learning content."""

import argparse
import json
from hashlib import sha256
from html import escape
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import CondPageBreak, ListFlowable, ListItem, PageBreak, Paragraph, SimpleDocTemplate
from reportlab.platypus.tableofcontents import TableOfContents

ROOT = Path(__file__).resolve().parents[1]
MATERIALS = ROOT / 'materials'
PACK = 'GET_EdTech_AI_Student_Starter_Pack'
QUICK = 'GET_EdTech_Workshop_Quick_Start'
TOPIC_EXPORTS = {
    'notebook': 'gemini-notebook-prompts.md',
    'research': 'medical-nursing-prompts.md',
    'assistant': 'assistant-automation-guide.md',
    'deep-research': 'deep-research-prompts.md',
}
PRACTICE_FILES = (
    'ai-for-learning.txt', 'sample-lecture.pdf', 'prediction-exercises.md',
    'research-worksheet.md', 'fact-check-exercise.md', 'prepared-research-brief.md',
    'sample-schedule.txt', 'writing-sample.txt', 'active-recall-lecture.txt',
    'active-recall-lecture.pdf', 'original-prediction-practice.md', 'model-test-log.md',
    'exam-schedule-scenario.txt', 'study-writing-sample.txt', 'sleep-claim-exercise.md',
    'sleep-research-worksheet.md', 'nursing-lecture-demo.txt', 'nursing-research-worksheet.md',
    'nursing-evidence-worked-example.md', 'automation-checklist.md',
)
DATASET_SHA256 = {
    'fruit-dataset.zip': '00aea41170ab80e103d81921d0179ac1d885f133efe36eee59a2fb7209b26bd4',
    'pets-dataset.zip': '4736688898a81cc17479d17df13f517bdbfd6e31533e749f78e1cc212947ffe4',
}
CANONICAL_HUB = 'https://get-edtech-ai-learning-hub.vercel.app/'
GENERATED_PRACTICE_FILES = {
    'sample-lecture.pdf', 'active-recall-lecture.pdf', 'nursing-evidence-worked-example.md',
}
STYLES = getSampleStyleSheet()
INK = colors.HexColor('#182437')
ACCENT = colors.HexColor('#075970')
STYLES.add(ParagraphStyle('PackTitle', fontName='Helvetica-Bold', fontSize=24,
                          leading=28, textColor=INK, spaceAfter=10, keepWithNext=True))
STYLES.add(ParagraphStyle('PackHeading', fontName='Helvetica-Bold', fontSize=13,
                          leading=17, textColor=ACCENT, spaceBefore=7, spaceAfter=4,
                          keepWithNext=True))
STYLES.add(ParagraphStyle('PackBody', fontName='Helvetica', fontSize=11,
                          leading=13.5, textColor=INK, spaceAfter=4, alignment=TA_LEFT))


def content(name):
    return json.loads((ROOT / 'content' / f'{name}.json').read_text(encoding='utf-8'))


def paragraph(text, style='PackBody'):
    return Paragraph(escape(text), STYLES[style])


def link(text, url):
    return Paragraph(f'<a href="{escape(url, quote=True)}" color="#075970"><u>{escape(text)}</u></a>',
                     STYLES['PackBody'])


def bullets(items, numbered=False):
    return ListFlowable([ListItem(paragraph(item), leftIndent=0) for item in items],
                        bulletType='1' if numbered else 'bullet', leftIndent=17,
                        bulletFontSize=10, bulletColor=ACCENT, spaceAfter=5)


def page_chrome(canvas, document):
    width, height = A4
    canvas.setFillColor(INK)
    canvas.setFont('Helvetica-Bold', 10)
    canvas.drawString(46, height - 32, 'GET EdTech  |  AI Literacy & Tools for Learning')
    canvas.setStrokeColor(colors.HexColor('#c7d4e6'))
    canvas.line(46, height - 41, width - 46, height - 41)
    canvas.setFillColor(ACCENT)
    canvas.setFont('Helvetica', 9)
    canvas.drawString(46, 27, 'Building the Future of Education.')
    canvas.drawRightString(width - 46, 27, str(document.page))


def pdf(path, title, elements, **metadata):
    document = SimpleDocTemplate(str(path), pagesize=A4, title=title, author='GET EdTech',
                                 leftMargin=46, rightMargin=46, topMargin=57, bottomMargin=45,
                                 invariant=1, **metadata)
    document.build(elements, onFirstPage=page_chrome, onLaterPages=page_chrome)


def make_guide(material_output):
    source = (MATERIALS / 'ai-for-learning.txt').read_text(encoding='utf-8').strip()
    body, references = source.split('\n\nFurther reading\n\n', 1)
    intro, *sections = body.split('\n\n')
    title = intro.splitlines()[0]
    elements = [paragraph(title, 'PackTitle')]
    for index in range(0, len(sections), 2):
        elements.extend((paragraph(sections[index], 'PackHeading'), paragraph(sections[index + 1])))
    elements.append(paragraph('Further reading', 'PackHeading'))
    for block in references.split('\n\n'):
        name, url = block.splitlines()
        elements.append(link(name, url))
    pdf(material_output / 'sample-lecture.pdf', title, elements)



def download_docs(data, hub):
    prompts = data['prompts']
    by_id = {prompt['id']: prompt for prompt in prompts}
    topics = data['topics']
    topic_docs = {TOPIC_EXPORTS[topic['id']]: topic_notes(topic, by_id, prompts, hub) for topic in topics}
    topic_docs['workshop-quick-start.md'] = quick_notes(data['labs'], hub)
    topic_docs['instructor-guide.md'] = instructor_notes(data['labs'], hub)
    return topic_docs


def quick_notes(labs, hub):
    lines = ['# GET EdTech Workshop Quick Start',
             'ENSAA BUA · 55 minutes of guided practice within the 150-minute session.',
             'Use the instructor’s screen or permitted accounts and public learning files. Keep student, patient and private information out of third-party tools.']
    for lab in labs:
        lines.extend([f"## {lab['name']} · {lab['minutes']} min", lab['mode'], lab['objective'],
                      f"**Start.** {lab['steps'][0]}",
                      f"**Check.** {lab['result']}",
                      f"**Fallback.** {lab['help'][0]}",
                      f"[Full workshop activity]({hub}#lab/{lab['id']})"])
    lines.extend(['## After the session', f'[Continue in the Complete Learning Hub]({hub}#learn).',
                  f'[Download the complete handbook]({hub}downloads/{PACK}.pdf).'])
    return '\n\n'.join(lines) + '\n'


def instructor_notes(labs, hub):
    lines = [
        '# Instructor Guide',
        'GET EdTech | AI Literacy & Tools for Learning | ENSAA BUA',
        '## Before the workshop',
        'Open the five guided activities and the approved datasets. Test Teachable Machine with a desktop browser and prepare the labelled classroom fallback. Open the guide in Gemini Notebook with public materials if your account supports it. Have the research worksheet and prepared brief available offline.',
        'Use a fictional schedule for any reminder demonstration. Prepare the action as a draft. Verify the exact saved time, time zone and next run only after approval. Have a manual reminder alternative.',
        'Use the 55-minute allocation below within the 150-minute workshop. Give optional activities as independent practice.',
    ]
    cues = [
        'Ask a learner to explain why a photo must stay held out. A high score on a wrong label does not establish performance. An unfamiliar fruit can still be assigned an available label.',
        'Ask which status is observable. A generated proposal is a draft, a saved listing is a schedule, and a visible output or history is run evidence.',
        'Ask learners to answer before the hint. Have them restate one concept and check it against the study guide.',
        'Have each learner open one citation and point to the supporting passage. Let learners work in pairs or use plain text and paper cards.',
        'Look for one independently opened original source, a bounded conclusion and the evidence design. The fictitious Lantern and Example citation is an exercise. A failed search alone only establishes that it was unverified in that search.',
    ]
    for lab, cue in zip(labs, cues):
        lines.extend([f"## {lab['minutes']} min · {lab['name']}", lab['mode'], cue,
                      f"**Fallback.** {lab['help'][0]}",
                      f"[Open activity]({hub}#lab/{lab['id']})"])
    lines.extend(['## After the workshop',
                  'Offer the original extended lab contexts, the standalone Final Challenge and the specialist guides. For the evidence walkthrough, separate the two traceable study records from the illustrative statistics example. Ask learners to report what they actually opened or ran.',
                  'Check accessible reading order, keyboard focus and mobile links. Confirm tools and scheduling availability using an eligible student account before a live demonstration.'])
    return '\n\n'.join(lines) + '\n'


def make_quick_pdf(labs, hub, downloads):
    elements = [paragraph('Workshop Quick Start', 'PackTitle'),
                paragraph('ENSAA BUA · Five activities · 55 practical minutes in the 150-minute session.'),
                paragraph('Open the public materials. Use permitted accounts, pair up, or follow the instructor’s screen.')]
    quick_checks = (
        'Compare two held-out pictures. Fallback: follow the screen or discuss the labelled simulation.',
        'Draft a day-seven reminder. Verify the saved schedule after approval, or use your phone.',
        'Try the weak and improved prompts. Answer before reviewing feedback. Pair up if needed.',
        'Open a source citation, try one recall question, and choose two review times. Plain text works.',
        'Open one original paper or abstract and state what it supports. Use the prepared brief as a fallback.',
    )
    for lab, check in zip(labs, quick_checks, strict=True):
        elements.extend([paragraph(f"{lab['minutes']} min · {lab['name']}", 'PackHeading'),
                         paragraph(lab['mode'] + '. ' + check),
                         link('Open activity: ' + lab['name'], hub + '#lab/' + lab['id'])])
    elements.extend([paragraph('After the workshop', 'PackHeading'),
                     link('Complete Learning Hub', hub+'#learn'),
                     link('Complete Student Handbook', hub+f'downloads/{PACK}.pdf')])
    pdf(downloads / f'{QUICK}.pdf', 'GET EdTech Workshop Quick Start', elements,
        lang='en', displayDocTitle=True)


def make_active_recall(material_output):
    source = (MATERIALS / 'active-recall-lecture.txt').read_text(encoding='utf-8').strip().split('\n\n')
    title, *sections = source
    elements = [paragraph(title.splitlines()[0], 'PackTitle'), paragraph(title.splitlines()[1])]
    for section in sections:
        lines = section.splitlines()
        if len(lines) > 1:
            elements.extend((paragraph(lines[0], 'PackHeading'), *[paragraph(line) for line in lines[1:]]))
        else:
            elements.append(paragraph(lines[0]))
    pdf(material_output / 'active-recall-lecture.pdf', 'Active Recall & Spaced Repetition', elements)


def prompt_notes(prompt):
    lines = [
        f"### {prompt['title']}", prompt['use_ar'], prompt['when'],
        '**Suitable tools:** ' + ', '.join(prompt['tools']),
        '**Required inputs:** ' + ', '.join(prompt['inputs']),
        '**Output language options:** ' + ', '.join(prompt['formats']),
        '~~~text', prompt['prompt'].strip(), '~~~',
        '**Expected output:** ' + prompt['result'],
        '**Verify:** ' + prompt['verification'],
        '**Example:** ' + prompt['example'],
        '**Common mistake:** ' + prompt['mistake'],
        '**Try next:** ' + prompt['followUp'],
    ]
    short = prompt.get('originalPrompt') or prompt.get('workshopText')
    if short:
        lines.extend(['**Short version:**', short])
    return '\n\n'.join(lines)


def topic_notes(topic, by_id, prompts, hub):
    lines = [f"# {topic['title']}", topic['arabic'], topic['description']]
    for section in topic['sections']:
        lines.extend([f"## {section['title']}", section['intro'],
                      '\n'.join(f'{i}. {text}' for i, text in enumerate(section['steps'],1))])
        if section.get('code'):
            lines.append('~~~text\n' + section['code'] + '\n~~~')
        for label, url in section['links']:
            lines.append(f"[{label}]({hub + url if url.startswith('#') else url})")
        if section['prompts']:
            lines.append('Try: ' + ', '.join(f"[{by_id[ref]['title']}]({hub}#prompt/{ref})" for ref in section['prompts']))
    lines.extend(['## Practice files', *[f'[{label}](../{path})' for path,label in topic['downloads'] if path.startswith('materials/')]])
    collection = [p for p in prompts if p['collection'] == topic['collection']]
    lines.extend(['## Prompt collection', *[prompt_notes(p) for p in collection]])
    return '\n\n'.join(lines) + '\n'


def append_copy_prompt(elements, title, prompt):
    elements.append(paragraph(title, 'PackHeading'))
    elements.extend(paragraph(line) for line in prompt.splitlines() if line.strip())


def append_lab(elements, lab, hub, workshop=False, by_id=None):
    label = 'Workshop activity' if workshop else 'Lab '+lab['id']
    elements.extend([paragraph(label + ' · ' + lab['name'], 'PackTitle'), paragraph(lab['objective'])])
    elements.append(paragraph(f"{lab['mode']} · about {lab['minutes']} minutes"))
    if workshop:
        elements.extend([paragraph(lab['need']), bullets(lab['objectives'])])
    elements.extend(link(name,url) for name,url in lab['tools'])
    materials = [name + ' (' + Path(path).name + ')' for path,name in lab['materials']] if workshop else lab['materials']
    if materials:
        elements.extend([paragraph('Materials in the ZIP', 'PackHeading'), bullets(materials)])
    elements.extend([paragraph('Follow the steps', 'PackHeading'), bullets(lab['steps'], numbered=True)])
    for title, value in lab['prompts'] + ([lab['optionalPrompt']] if lab.get('optionalPrompt') else []):
        text = by_id[value['ref']]['workshopText'] if isinstance(value, dict) else value
        append_copy_prompt(elements, title, text)
    elements.extend([paragraph('Expected result', 'PackHeading'), paragraph(lab['result'] if workshop else lab['deliverable']),
                     paragraph('Student checklist', 'PackHeading'), bullets([text for _,text in lab['check']] if workshop else lab['check'])])
    if workshop:
        elements.extend([paragraph('Troubleshooting', 'PackHeading'), bullets(lab['help']),
                         paragraph('Optional practice', 'PackHeading'), bullets(lab['practice'])])
        for path, name in lab.get('extension', []):
            elements.append(link(name,hub+path))
        for name, url in lab.get('optionalTools', []):
            elements.append(link(name,url))
        if lab.get('exercise'):
            elements.extend(paragraph(lab['exercise'][key]) for key in ('citation','question','answer'))
    else:
        elements.extend([paragraph('Extension', 'PackHeading'), paragraph(lab['challenge']),
                         paragraph('Safe practice', 'PackHeading'), paragraph(lab['safety'])])


class Handbook(SimpleDocTemplate):
    """Use the same chapter targets for the PDF outline and the printed contents."""

    def beforeDocument(self):
        self.chapter_count = 0

    def afterFlowable(self, flowable):
        if not isinstance(flowable, Paragraph) or flowable.style.name != 'PackTitle':
            return
        self.chapter_count += 1
        key = f'chapter-{self.chapter_count}'
        title = flowable.getPlainText()
        if self.chapter_count == 1:
            self.canv.bookmarkPage(key)
        else:
            top = self.frame._y + flowable.height + flowable.getSpaceAfter()
            self.canv.bookmarkPage(key, fit='FitH', top=top)
            self.notify('TOCEntry', (0, escape(title), self.page, key))
        self.canv.addOutlineEntry(title, key)


def handbook_page(canvas, document):
    page_chrome(canvas, document)
    if document.page > 1:
        canvas.setFont('Helvetica', 9)
        canvas.drawString(230, 27, 'Back to contents')
        canvas.linkRect('Back to contents', 'chapter-1', (228, 25, 300, 37), relative=0)


def build_handbook(data, hub, downloads):
    prompts = data['prompts']
    by_id = {prompt['id']: prompt for prompt in prompts}
    contents = TableOfContents(
        levelStyles=[ParagraphStyle('HandbookContents', fontName='Helvetica', fontSize=10,
                                   leading=12, textColor=ACCENT, rightIndent=26)],
        dotsMinLevel=0,
    )
    elements = [paragraph('Complete Student Handbook', 'PackTitle'),
                paragraph('AI Literacy & Tools for Learning · ENSAA BUA'),
                paragraph('Begin with the Workshop Quick Start or explore a subject independently. This English print edition is paired with Arabic prompt explanations and editable collections in the ZIP and online hub.'),
                link('Workshop Quick Start (PDF)', hub + f'downloads/{QUICK}.pdf'),
                link('Complete Learning Hub', hub + '#learn'),
                paragraph('Contents', 'PackHeading'),
                paragraph('Select a chapter below or use your PDF reader’s bookmarks.'),
                contents, PageBreak()]
    for lab in data['labs']:
        elements.append(CondPageBreak(155))
        append_lab(elements, lab, hub, workshop=True, by_id=by_id)
    for lab in data['extended-labs']:
        elements.append(CondPageBreak(155))
        append_lab(elements, lab, hub)
    challenge = data['final-challenge']
    elements.extend([CondPageBreak(155), paragraph('Final Challenge', 'PackTitle'), paragraph(f"{challenge['minutes']} minutes · Independent practice"),
                     bullets([f"{s['action']} ({s['minutes']} min)" for s in challenge['steps']],numbered=True),
                     paragraph('Record your work', 'PackHeading'), bullets(challenge['record']),
                     paragraph('Self-check', 'PackHeading'), bullets(challenge['self_check']), paragraph(challenge['note'])])
    for topic in data['topics']:
        elements.extend([CondPageBreak(155), paragraph(topic['title'], 'PackTitle'), paragraph(topic['description'])])
        for section in topic['sections']:
            elements.extend([paragraph(section['title'], 'PackHeading'), paragraph(section['intro']), bullets(section['steps'],numbered=True)])
            if section.get('code'):
                elements.extend(paragraph(line) for line in section['code'].splitlines())
            elements.extend(link(name,hub+url if url.startswith('#') else url) for name,url in section['links'])
            elements.extend(link(by_id[ref]['title'], hub+'#prompt/'+ref) for ref in section['prompts'])
    guide = data['cheat-sheet']
    elements.extend([CondPageBreak(155), paragraph('Prompt Engineering', 'PackTitle'),
                     bullets([f"{entry['name']} · {entry['example']}" for entry in guide['formula']]),
                     paragraph('Combined example', 'PackHeading'),
                     paragraph('Act as a nursing educator. I am a first-year university student. Explain the respiratory system using simple language and only the attached lecture. Include a summary table and five practice questions.'),
                     paragraph('AI fundamentals example', 'PackHeading'),
                     bullets([f'{part} · {example}' for part,_,example in guide['currentFormula']]),
                     paragraph('Techniques', 'PackHeading'),
                     bullets([f"{entry['name']} · {entry['description']}" for entry in guide['techniques']]),
                     paragraph('Weak and improved examples', 'PackHeading'),
                     bullets([f"{entry['weak']} → {entry['effective']}" for entry in guide['weak_vs_effective']]),
                     paragraph('Reusable instructions', 'PackHeading'),
                     bullets([f"{entry['name']} · {entry['text']}" for entry in guide['instructions']]),
                     paragraph('Review cycle', 'PackHeading'), paragraph(' → '.join(guide['cycle'])),
                     paragraph('Before sending', 'PackHeading'), bullets(guide['checklist'])])
    for collection in dict.fromkeys(prompt['collection'] for prompt in prompts):
        elements.extend([CondPageBreak(155), paragraph(f'Prompt Library · {collection}', 'PackTitle')])
        for item in (prompt for prompt in prompts if prompt['collection'] == collection):
            elements.extend([paragraph(item['title'], 'PackHeading'), paragraph(item['when']),
                             paragraph('Tools: '+', '.join(item['tools']))])
            elements.extend(paragraph(line) for line in item['prompt'].splitlines() if line.strip())
            for key,label in [('result','Expected'),('verification','Verify'),('example','Example'),
                              ('mistake','Common mistake'),('followUp','Try next')]:
                elements.append(paragraph(label + ': ' + item[key]))
            short = item.get('originalPrompt') or item.get('workshopText')
            if short:
                elements.append(paragraph('Short version: '+short))
    elements.extend([CondPageBreak(155), paragraph('AI Toolkit', 'PackTitle')])
    for tool in data['tools']:
        elements.extend([paragraph(tool['name'], 'PackHeading'), paragraph(tool['use']),
                         paragraph(tool['example']), paragraph(tool['access']), paragraph(tool.get('privacy','')), link('Tool',tool['url'])])
        if tool.get('historicalExample'):
            elements.extend([paragraph(tool['historicalUse']),paragraph('Original example: '+tool['historicalExample'])])
        if tool.get('source'):
            elements.append(link('Provider documentation',tool['source']))
    elements.extend([CondPageBreak(155), paragraph('Learning Resources', 'PackTitle')])
    for item in data['resources']:
        elements.extend([paragraph(item['name'], 'PackHeading'),
                         paragraph(' · '.join(item[k] for k in ('provider','level','language') if item.get(k))),
                         paragraph(item['topic']),link('Open resource',item['url'])])
        for k in ('historicalTopic','access'):
            if item.get(k):
                elements.append(paragraph(item[k]))
    road = data['roadmaps']
    elements.extend([CondPageBreak(155), paragraph('Learning Roadmaps and Projects', 'PackTitle')])
    for track in road['quickTracks']:
        elements.extend([paragraph(track['title'], 'PackHeading'), paragraph(track['audience']), bullets(track['steps'],numbered=True)])
    for track in road['tracks']:
        elements.extend([paragraph(track['title'], 'PackHeading'), paragraph(track['audience']),
                         bullets([f'{a} · {b}' for a,b in track['milestones']])])
    elements.extend([paragraph('30-day challenge', 'PackHeading'), bullets([f"{item['week']} · {item['focus']} · {item['project']}" for item in road['challenge']]),
                     paragraph('Projects', 'PackHeading'),bullets([f"{item['level']} · {item['name']}" for item in road['projects']])])
    prod = data['productivity']
    elements.extend([CondPageBreak(155), paragraph('AI Productivity Guide', 'PackTitle'),
                     bullets([f"{item['period']} · {item['action']}" for item in prod['daily']]),
                     paragraph('Frameworks', 'PackHeading'),
                     bullets([f"{item['name']} · {item['description']}" for item in prod['frameworks']]),
                     paragraph('Personal assistant prompt', 'PackHeading'), paragraph(prod['prompt']),
                     paragraph('Seven-day challenge', 'PackHeading'), bullets(prod['challenge'],numbered=True),
                     paragraph('Weekly review', 'PackHeading'),
                     paragraph('What did I complete and learn? Which outputs did I verify? What should I do myself, delegate or remove? What is my next small improvement?')])
    document = Handbook(str(downloads / f'{PACK}.pdf'), pagesize=A4,
                        title='GET EdTech Complete Student Handbook', author='GET EdTech',
                        leftMargin=46, rightMargin=46, topMargin=57, bottomMargin=45,
                        invariant=1, lang='en', displayDocTitle=True)
    document.multiBuild(elements, onFirstPage=handbook_page, onLaterPages=handbook_page)


def lab_notes(lab, workshop, by_id):
    lines = [f"# {lab['name']}", f"{lab['mode']} · {lab['minutes']} min", lab['objective']]
    if workshop:
        lines.extend(['## What you need', lab['need'], '## Learning objectives',
                      *[f'- {goal}' for goal in lab['objectives']]])
    lines.extend(['## Tools', *[f'- [{name}]({url})' for name,url in lab['tools']]])
    materials = lab['materials'] if workshop else [('materials/'+name,name) for name in lab['materials']]
    lines.extend(['## Materials', *[f'- [{title}](../{path})' for path,title in materials]])
    lines.extend(['## Follow the steps', *[f'{i}. {step}' for i,step in enumerate(lab['steps'],1)]])
    for name, value in lab['prompts'] + ([lab['optionalPrompt']] if lab.get('optionalPrompt') else []):
        text = by_id[value['ref']]['workshopText'] if isinstance(value,dict) else value
        lines.extend([f'## {name}', text])
    lines.extend(['## Expected result', lab['result'] if workshop else lab['deliverable'],
                  '## Checklist', *[f'- [ ] {item[1] if workshop else item}' for item in lab['check']]])
    if workshop:
        lines.extend(['## Troubleshooting',*lab['help'],'## Optional practice',*lab['practice']])
        lines.extend(f'- [{title}](../{path})' for path,title in lab.get('extension',[]))
        lines.extend(f'- [{title}]({url})' for title,url in lab.get('optionalTools',[]))
        if lab.get('exercise'):
            lines.extend(['## Citation exercise', lab['exercise']['citation'],lab['exercise']['question'],
                          '### Reveal after checking',lab['exercise']['answer']])
    else:
        lines.extend(['## Extension',lab['challenge'],'## Safe practice',lab['safety']])
    return '\n\n'.join(lines) + '\n'


def zip_entry(archive, name, data):
    archive.writestr(ZipInfo(name),data,compress_type=ZIP_DEFLATED,compresslevel=9)


def build_zip(data, datasets, docs, downloads, material_output):
    by_id = {p['id']: p for p in data['prompts']}
    with ZipFile(downloads / f'{PACK}.zip','w') as archive:
        start = (
            '# GET EdTech Complete Student Starter Pack\n\n'
            f'Open {PACK}.pdf for the complete handbook. Open {QUICK}.pdf '
            'for the 55-minute workshop path. The eight original labs are in workbook/ and '
            'the guided activities are in workshop/. Downloads contains editable specialist prompt '
            'collections, an instructor guide and the Quick Start. The prompt library includes Arabic '
            'explanations. Content JSON is generated under web-content/ for offline reference.\n\n'
            'The authentic Fruits and Pets photo archives include training, held-out tests and '
            'full attribution. Keep sources.csv with any redistribution. Use workshop checklists '
            'and verified original sources, and keep private information outside examples.\n'
        )
        zip_entry(archive,'START-HERE.md',start)
        for basename in (f'{PACK}.pdf', f'{QUICK}.pdf'):
            zip_entry(archive,basename,(downloads/basename).read_bytes())
        for lab in data['extended-labs']:
            zip_entry(archive,f"workbook/lab-{lab['id']}.md",lab_notes(lab,False,by_id))
        for index,lab in enumerate(data['labs'],1):
            zip_entry(archive,f'workshop/lab-{index:02}.md',lab_notes(lab,True,by_id))
        for name,body in docs.items():
            zip_entry(archive,'downloads/'+name,body)
        for name,body in datasets.items():
            zip_entry(archive,'materials/'+name,body)
        for name in PRACTICE_FILES:
            directory = material_output if name in GENERATED_PRACTICE_FILES else MATERIALS
            zip_entry(archive,'materials/'+name,(directory/name).read_bytes())
        for name,value in data.items():
            # The historical labs mirror describes the eight independent labs.
            target = 'workshop-labs' if name=='labs' else 'labs' if name=='extended-labs' else name
            zip_entry(archive,f'web-content/{target}.json',json.dumps(value,ensure_ascii=False,indent=2)+'\n')
        zip_entry(archive,'prompt-library.md','# Prompt Library\n\n'+'\n\n'.join(prompt_notes(p) for p in data['prompts'])+'\n')
        road = data['roadmaps']
        road_notes = ['# Learning Roadmaps and Projects']
        for track in road['quickTracks']:
            road_notes.extend(['## '+track['title'],track['audience'],*['- '+step for step in track['steps']]])
        for track in road['tracks']:
            road_notes.extend(['## '+track['title'],track['audience'],*[f"- {title} — {step}" for title,step in track['milestones']]])
        road_notes.extend(['## 30-day challenge',*[f"- {item['week']}: {item['focus']} — {item['project']}" for item in road['challenge']],
                           '## Projects',*[f"- {item['level']}: {item['name']}" for item in road['projects']]])
        zip_entry(archive,'learning-roadmaps.md','\n\n'.join(road_notes)+'\n')


def worked_example_notes(topic):
    lines = ['# Nursing simulation evidence walkthrough',
             'Educational example for assignments and graduation projects. Use the editable research worksheet for your own work.']
    for section in topic['sections']:
        if section['id'] == 'tools':
            continue
        lines.extend([f"## {section['title']}", section['intro'],
                      *[f"{index}. {text}" for index, text in enumerate(section['steps'], 1)]])
        if section.get('code'):
            lines.append('~~~text\n' + section['code'] + '\n~~~')
        lines.extend(f'- [{title}]({url})' for title, url in section['links'])
    return '\n\n'.join(lines) + '\n'


def base_origin(value):
    """Accept an origin, with no path, credentials or Preview bypass parameters."""
    if any(character.isspace() or ord(character) < 32 or character in '?#%\\' for character in value):
        raise argparse.ArgumentTypeError('Use a plain origin with no credentials, path, query, or fragment.')
    try:
        parsed = urlsplit(value)
        port = parsed.port
    except ValueError:
        raise argparse.ArgumentTypeError('Use a valid origin.') from None
    loopback = parsed.hostname in ('localhost', '127.0.0.1', '::1')
    if (parsed.scheme != 'https' and not (parsed.scheme == 'http' and loopback)
            or not parsed.hostname or parsed.username is not None or parsed.password is not None
            or parsed.path not in ('', '/') or port == 0):
        raise argparse.ArgumentTypeError('Use HTTPS or loopback HTTP with no credentials, path, query, or fragment.')
    return f'{parsed.scheme}://{parsed.netloc}/'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base-url', type=base_origin, default=CANONICAL_HUB,
                        help='Site origin for links. Defaults to the public production origin.')
    parser.add_argument('--output-dir', type=Path,
                        help='Root for generated downloads and materials. Required outside the checkout for a different origin.')
    args = parser.parse_args()
    output = args.output_dir.resolve() if args.output_dir else ROOT
    if args.base_url != CANONICAL_HUB and output.is_relative_to(ROOT):
        parser.error('A non-production --base-url requires --output-dir outside the checkout.')

    datasets = {}
    for name, expected in DATASET_SHA256.items():
        payload = (MATERIALS / name).read_bytes()
        if sha256(payload).hexdigest() != expected:
            raise SystemExit(f'materials/{name} must match the approved Lab 01 photo archive.')
        datasets[name] = payload

    downloads = output / 'downloads'
    material_output = output / 'materials'
    downloads.mkdir(parents=True, exist_ok=True)
    material_output.mkdir(parents=True, exist_ok=True)
    names = ('labs', 'extended-labs', 'session', 'tools', 'prompts', 'resources', 'roadmaps',
             'cheat-sheet', 'productivity', 'final-challenge', 'topics')
    data = {name: content(name) for name in names}
    research_topic = next(topic for topic in data['topics'] if topic['id'] == 'research')
    (material_output / 'nursing-evidence-worked-example.md').write_text(
        worked_example_notes(research_topic), encoding='utf-8', newline='\n')
    docs = download_docs(data, args.base_url)
    for name, body in docs.items():
        (downloads / name).write_text(body, encoding='utf-8', newline='\n')
    make_guide(material_output)
    make_active_recall(material_output)
    make_quick_pdf(data['labs'], args.base_url, downloads)
    build_handbook(data, args.base_url, downloads)
    build_zip(data, datasets, docs, downloads, material_output)


if __name__ == '__main__':
    main()
