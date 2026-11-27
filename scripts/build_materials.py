"""Refresh the downloadable PDFs and ZIP from the current learning content."""

import json
from hashlib import sha256
from html import escape
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import ListFlowable, ListItem, PageBreak, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parents[1]
MATERIALS = ROOT / 'materials'
DOWNLOADS = ROOT / 'downloads'
PACK = 'GET_EdTech_AI_Student_Starter_Pack'
DATASET_SHA256 = {
    'fruit-dataset.zip': '00aea41170ab80e103d81921d0179ac1d885f133efe36eee59a2fb7209b26bd4',
    'pets-dataset.zip': '4736688898a81cc17479d17df13f517bdbfd6e31533e749f78e1cc212947ffe4',
}
HUB = 'https://get-edtech-ai-learning-hub.vercel.app/'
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


def pdf(path, title, elements):
    document = SimpleDocTemplate(str(path), pagesize=A4, title=title, author='GET EdTech',
                                 leftMargin=46, rightMargin=46, topMargin=57, bottomMargin=45,
                                 invariant=1)
    document.build(elements, onFirstPage=page_chrome, onLaterPages=page_chrome)


def make_guide():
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
    pdf(MATERIALS / 'sample-lecture.pdf', title, elements)


def make_starter_pdf(labs, session):
    title = 'AI Student Starter Pack'
    live_time = sum(lab['minutes'] for lab in labs)
    duration = session['durationMinutes']
    elements = [
        paragraph(title, 'PackTitle'),
        paragraph(f"{session['session']} | {session['audience']}"),
        paragraph(f'{live_time} minutes of guided practice in a {duration}-minute session. '
                  'Take more time when working independently.'),
        link('Open the AI Learning Hub', HUB),
        paragraph('Before you start', 'PackHeading'),
        paragraph('Follow the shared screen in the instructor demos. For hands-on labs, open '
                  'the named tool or work with a partner. Use the included public files. '
                  'Keep private and patient information out of AI tools.'),
        paragraph('Your live sequence', 'PackHeading'),
        bullets([f"{lab['name']} ({lab['mode']}, {lab['minutes']} min)" for lab in labs], numbered=True),
        paragraph('Study actively', 'PackHeading'),
        paragraph('Give it a try before asking for the answer. Check one important claim '
                  'against its source. Revisit an idea after a day or two.'),
    ]
    for index, lab in enumerate(labs, 1):
        elements.extend([
            PageBreak(), paragraph(f"Lab {index:02d} | {lab['name']}", 'PackTitle'),
            paragraph(f"{lab['mode']} | {lab['minutes']} min guided live"), paragraph(lab['objective']),
            paragraph('What you need', 'PackHeading'), paragraph(lab['need']),
            *[link(name, url) for name, url in lab['tools']],
        ])
        if lab['materials']:
            elements.append(bullets([f"{name} ({Path(path).name})" for path, name in lab['materials']]))
        elements.extend([paragraph('Follow the steps', 'PackHeading'), bullets(lab['steps'], numbered=True)])
        if lab['prompts']:
            title, text = lab['prompts'][1 if lab.get('builder') == 'tutor' else 0]
            elements.extend([paragraph(title, 'PackHeading'), paragraph(text)])
            elements.append(link('Open all prompts and practice instructions', HUB + '#lab/' + lab['id']))
        elements.extend([
            paragraph('Expected result', 'PackHeading'), paragraph(lab['result']),
            paragraph('Completion checklist', 'PackHeading'), bullets([item for _, item in lab['check']]),
            paragraph('If you need an alternative', 'PackHeading'),
            paragraph(' '.join(lab['help'][:2]) if lab['id'] == 'train-first-model' else lab['help'][0]),
        ])
        if lab['id'] == 'train-first-model':
            elements.extend([
                paragraph('Optional image projects', 'PackHeading'),
                paragraph('Find pets-dataset.zip in the Starter Pack ZIP.'),
                bullets(lab['practice'][:2]),
            ])
        if lab.get('exercise'):
            elements.append(paragraph('Open fact-check-exercise.md in the ZIP for the citation practice and reveal.'))
    pdf(DOWNLOADS / f'{PACK}.pdf', 'GET EdTech AI Student Starter Pack', elements)


def lab_notes(lab, index):
    lines = [f"# Lab {index:02d} — {lab['name']}", f"{lab['mode']} · {lab['minutes']} min guided live",
             lab['objective'], '## What you need', lab['need']]
    for name, url in lab['tools']:
        lines.append(f'- [{name}]({url})')
    for path, name in lab['materials']:
        lines.append(f'- [{name}](../{path})')
    lines.extend(['## Follow the steps', *[f'{i}. {step}' for i, step in enumerate(lab['steps'], 1)]])
    for name, text in lab['prompts']:
        lines.extend([f'## {name}', text])
    lines.extend(['## Expected result', lab['result'], '## Completion checklist',
                  *[f'- [ ] {item}' for _, item in lab['check']], '## Troubleshooting',
                  *[f'- {item}' for item in lab['help']], '## Optional practice',
                  *[f'- {item}' for item in lab['practice']]])
    for path, name in lab.get('extension', []):
        lines.append(f'- [{name}](../{path})')
    if lab.get('exercise'):
        lines.append('- [Citation exercise and reveal](../materials/fact-check-exercise.md)')
    if lab.get('optionalPrompt'):
        title, body = lab['optionalPrompt']
        lines.extend([f'## {title}', body])
    return '\n\n'.join(lines) + '\n'


def zip_entry(archive, name, data):
    archive.writestr(ZipInfo(name), data, compress_type=ZIP_DEFLATED, compresslevel=9)


def make_zip(labs, prompts, roadmaps, datasets):
    names = ['ai-for-learning.txt', 'sample-lecture.pdf', 'prediction-exercises.md',
             'research-worksheet.md', 'fact-check-exercise.md', 'prepared-research-brief.md',
             'sample-schedule.txt', 'writing-sample.txt']
    with ZipFile(DOWNLOADS / f'{PACK}.zip', 'w') as archive:
        zip_entry(archive, 'START-HERE.md',
                  f'# GET EdTech AI Student Starter Pack\n\nOpen {PACK}.pdf, then use the '
                  'workbook for the five lab instructions, prompts and fallback paths. The practice files '
                  'are in materials/. Live targets total 55 minutes. Take more time for independent work.\n\n'
                  f'Online hub: {HUB}\n')
        zip_entry(archive, f'{PACK}.pdf', (DOWNLOADS / f'{PACK}.pdf').read_bytes())
        for i, lab in enumerate(labs, 1):
            zip_entry(archive, f'workbook/lab-{i:02d}.md', lab_notes(lab, i))
        for name, data in datasets.items():
            zip_entry(archive, f'materials/{name}', data)
        for name in names:
            zip_entry(archive, f'materials/{name}', (MATERIALS / name).read_bytes())
        prompt_sections = [f"## {p['title']}\n\n{p['when']}\n\n{p['prompt']}\n\nExpected: {p['result']}"
                           for p in prompts]
        zip_entry(archive, 'prompt-library.md', '# Prompt Library\n\n' + '\n\n'.join(prompt_sections) + '\n')
        roadmap_sections = [f"## {t['title']}\n\n{t['audience']}\n\n" +
                            '\n'.join(f'- {step}' for step in t['steps']) for t in roadmaps]
        zip_entry(archive, 'learning-roadmaps.md', '# Learning roadmaps\n\n' + '\n\n'.join(roadmap_sections) + '\n')


if __name__ == '__main__':
    datasets = {}
    for name, expected_hash in DATASET_SHA256.items():
        data = (MATERIALS / name).read_bytes()
        if sha256(data).hexdigest() != expected_hash:
            raise SystemExit(f'materials/{name} must match the approved Lab 01 photo archive.')
        datasets[name] = data
    labs = content('labs')
    make_guide()
    make_starter_pdf(labs, content('session'))
    make_zip(labs, content('prompts'), content('roadmaps'), datasets)
