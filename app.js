const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const main = $('#main');
const storagePrefix = 'get-edtech:';
const progressKey = 'lab-progress-v2';
const temporaryStorage = new Map();
const contentFiles = ['labs', 'extended-labs', 'session', 'tools', 'prompts', 'resources', 'roadmaps',
  'cheat-sheet', 'productivity', 'final-challenge', 'topics'];
const pack = 'downloads/GET_EdTech_AI_Student_Starter_Pack';
const legacyLabs = {
  '01': ['AI From Scratch', 'train-first-model', { 0: 'separate', 2: 'confidence' }],
  '02': ['AI Personal Tutor', 'personal-tutor', { 0: 'tailored', 1: 'attempt' }],
  '03': ['Research & Fact-Checking', 'research-verification', { 0: 'original', 1: 'evidence', 2: 'causation' }],
  '04': ['AI Study & Productivity', 'study-productivity', { 0: 'citation', 1: 'recall', 2: 'revision' }],
  '05': ['AI Content Creation', 'visual-practice', {}],
  '06': ['AI Agents & Automation', 'personal-assistant', { 0: 'action-status' }],
  '07': ['AI Personal Assistant', 'personal-assistant', { 0: 'tailored', 1: 'realistic' }],
  '08': ['AI Deep Research', 'research-verification', { 1: 'original' }],
};
const quickStart = 'downloads/GET_EdTech_Workshop_Quick_Start.pdf';
const promptDraftKey = id => 'prompt-draft:' + id;
const sessionDraftNotice = 'Browser storage is unavailable. Changes last until you close or reload this page.';
const pageSize = 15;
const PROMPT_FILTERS = [
  ['collection', 'Collection'], ['category', 'Learning objective'], ['tools', 'Tool'],
  ['discipline', 'Discipline'], ['difficulty', 'Difficulty'], ['inputType', 'Required input'],
  ['outputType', 'Expected output'], ['formats', 'Output language'],
];
let promptById;
let data;
let progress = {};
let toastTimer;

function read(key, fallback) {
  if (temporaryStorage.has(key)) return temporaryStorage.get(key);
  try {
    return JSON.parse(localStorage.getItem(storagePrefix + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value, showFailureNotice = true) {
  try {
    if (value === null) localStorage.removeItem(storagePrefix + key);
    else localStorage.setItem(storagePrefix + key, JSON.stringify(value));
    temporaryStorage.delete(key);
    return true;
  } catch {
    temporaryStorage.set(key, value);
    if (showFailureNotice) notice('Browser storage is unavailable. Changes will last until this page is closed or reloaded.');
    return false;
  }
}

function notice(message) {
  const toast = $('#toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 4000);
}

function normalizeProgress(value) {
  return Object.fromEntries(data.labs.map(lab => {
    const stored = value?.[lab.id];
    const selected = Array.isArray(stored) ? lab.check.map(([id]) => id).filter(id => stored.includes(id)) : [];
    return [lab.id, selected];
  }));
}

function loadProgress() {
  const current = read(progressKey, null);
  if (current && typeof current === 'object' && !Array.isArray(current)) return normalizeProgress(current);
  const migrated = normalizeProgress(null);
  let hadLegacyProgress = false;
  for (const [oldId, [, target, matches]] of Object.entries(legacyLabs)) {
    const old = read('lab-' + oldId, []);
    if (!Array.isArray(old) || !old.length) continue;
    hadLegacyProgress = true;
    for (const index of Object.keys(matches)) {
      const check = matches[index];
      if (old.includes(Number(index)) && !migrated[target].includes(check)) migrated[target].push(check);
    }
  }
  if (hadLegacyProgress) save(progressKey, migrated);
  return migrated;
}

function setTheme(value) {
  const light = value === 'light';
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  $('#theme').setAttribute('aria-pressed', String(light));
  $('meta[name="theme-color"]').content = light ? '#f2f6fd' : '#0b1020';
}

setTheme(read('theme', 'dark'));
$('#theme').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(next);
  save('theme', next);
});
$('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});

const safeExternal = url => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' ? parsed.href : '';
  } catch {
    return '';
  }
};
const external = (name, url, style = 'secondary') => {
  const href = safeExternal(url);
  return href ? `<a class="btn ${style}" href="${escape(href)}" target="_blank" rel="noopener noreferrer"><span>${escape(name)}</span><span class="sr-only"> (opens in a new tab)</span></a>` : '';
};
const download = (file, name) => `<a class="btn secondary" href="${escape(file)}" download>${escape(name)}</a>`;
const list = (items, ordered = false) => {
  const tag = ordered ? 'ol' : 'ul';
  return `<${tag} class="${ordered ? 'steps' : 'plain-list'}">${items.map(item => `<li>${escape(item)}</li>`).join('')}</${tag}>`;
};
const disclosure = (label, html, id = '') => `<details${id ? ` id="${escape(id)}"` : ''}><summary>${escape(label)}</summary><div class="disclosure-body">${html}</div></details>`;
const sectionTitle = (title, description) => `<div class="page-intro"><h1>${escape(title)}</h1><p>${escape(description)}</p></div>`;
const labNumber = lab => String(data.labs.indexOf(lab) + 1).padStart(2, '0');
const labHref = lab => '#lab/' + lab.id;
const isDone = lab => lab.check.every(([check]) => progress[lab.id].includes(check));
const completedCount = () => data.labs.filter(isDone).length;

function progressSummary() {
  return `<aside class="progress-panel" aria-labelledby="progress-title">
    <h2 id="progress-title">Your progress</h2>
    <p class="progress-count" id="progress-count">${completedCount()} of ${data.labs.length} workshop activities complete</p>
    <progress id="course-progress" aria-labelledby="progress-count" max="${data.labs.length}" value="${completedCount()}"></progress>
    <p class="muted">Your checklist stays in this browser.</p>
  </aside>`;
}

function workshop() {
  const first = data.labs.find(lab => !isDone(lab)) ?? data.labs[0];
  const liveMinutes = data.labs.reduce((sum, lab) => sum + lab.minutes, 0);
  return `<section class="hero">
    <div class="hero-content">
      <p class="eyebrow">${escape(data.session.audience)} · GET EdTech</p>
      <h1>Workshop Path</h1>
      <p>Follow the five activities for the live ENSAA session. Work along with the instructor or use the fallback listed in each activity.</p>
      <div class="actions"><a class="btn" href="${labHref(first)}">${completedCount() && completedCount() < data.labs.length ? 'Resume workshop' : 'Start workshop'}</a>
      ${download(quickStart, 'Workshop Quick Start (PDF)')}</div>
    </div>
    ${progressSummary()}
  </section>
  <section class="section" aria-labelledby="lab-list-title">
    <div class="section-header"><h2 id="lab-list-title">Practical labs</h2><p>${liveMinutes} minutes of guided practice in a ${data.session.durationMinutes}-minute session. Take more time when working independently.</p></div>
    <ol class="lab-list">${data.labs.map(lab => `<li><article class="lab-row">
      <span class="lab-num">Lab ${labNumber(lab)}</span>
      <div><h3><a href="${labHref(lab)}">${escape(lab.name)}</a></h3><p>${escape(lab.objective)}</p></div>
      <div class="lab-meta"><span class="tag ${lab.mode === 'Instructor Demo' ? 'demo' : 'hands-on'}">${escape(lab.mode)}</span>
      <span>${lab.minutes} min${isDone(lab) ? ' · Complete' : ''}</span></div>
      </article></li>`).join('')}</ol>
    <p class="muted">For instructor demos, follow the shared screen. For hands-on labs, open the tool yourself or work with a partner.</p>
  </section>`;
}

const promptText = value => typeof value === 'string' ? value : promptById.get(value.ref).workshopText;

function promptBlock(title, text, id) {
  return `<div class="prompt-block"><h3>${escape(title)}</h3>
    <pre class="prompt" id="${escape(id)}">${escape(text)}</pre>
    <button class="ghost" type="button" data-copy="${escape(id)}" aria-label="Copy prompt: ${escape(title)}">Copy prompt</button></div>`;
}

const builderFields = {
  general: [
    ['Role', 'a university learning coach'], ['Context', 'I am a first-year nursing student'],
    ['Task', 'explain one concept and check my understanding'], ['Constraints', 'use only my authorized lecture'],
    ['Output format', 'a short explanation and two questions; wait for my answers'],
  ],
  academic: [
    ['Major', 'Nursing'], ['Year', 'Fourth year'], ['Goals', 'prepare a realistic study week'],
    ['Responsibilities', 'study planning, deadlines, and daily review'],
  ],
  tutor: [
    ['Topic', 'the difference between artificial intelligence, machine learning and generative AI'],
    ['Level', 'university beginner with no technical background'],
    ['Language', 'English'],
    ['Examples', 'everyday student life'],
    ['Learning style', 'short explanations and one question at a time'],
  ],
  assistant: [
    ['Learning goal', 'understand AI fundamentals and use AI tools for learning'],
    ['Days', '7 days'],
    ['Time per day', '20 minutes'],
    ['Practice and review', 'one tool exercise, revision and a final progress review'],
  ],
};

function builder(type) {
  const title = ['assistant', 'academic'].includes(type) ? 'Your assistant instructions' : 'Your prompt';
  return `<div class="builder" data-builder="${type}">
    <p>Change any field, then copy your personalized instructions.</p>
    <div class="builder-fields">${builderFields[type].map(([label, value], index) => `<div><label for="builder-field-${index}">${escape(label)}</label><textarea id="builder-field-${index}" rows="2" maxlength="240" dir="auto">${escape(value)}</textarea></div>`).join('')}</div>
    ${promptBlock(title, '', 'builder-output')}
  </div>`;
}

function updateBuilder(form) {
  const type = form.dataset.builder;
  const values = $$('textarea', form).map((field, index) => field.value.trim() || builderFields[type][index][1]);
  if (type === 'general' || type === 'academic') {
    const lines = builderFields[type].map(([label], index) => label + ': ' + values[index]);
    const ending = type === 'academic'
      ? 'Ask about missing dates and fixed commitments. Build a realistic plan with breaks, verify actual capabilities and ask before external actions.'
      : 'Identify uncertainty and show me where I can verify the output.';
    $('#builder-output', form).textContent = [...lines, ending].join('\n');
  } else if (type === 'tutor') {
    const [topic, level, language, examples, style] = values;
    $('#builder-output').textContent = `Act as my AI tutor. My level is ${level}. Teach me about ${topic}. Use ${language}, examples from ${examples}, and this learning style: ${style}. Ask one question at a time and wait. Give me a hint if I am stuck, then explain my mistakes before moving on.`;
  } else {
    const [goal, days, time, practice] = values;
    $('#builder-output').textContent = `Act as my AI learning assistant. My goal is to ${goal}. Plan for ${days} with ${time} per day. Include ${practice}. Show one row per day with a goal, activity and time. Ask about missing details. List actions as suggestions, check what features you actually have and ask for explicit approval before taking any external action. Report actions as completed only when verified.`;
  }
}

function labPage(lab) {
  const index = data.labs.indexOf(lab);
  const next = data.labs[index + 1];
  const prev = data.labs[index - 1];
  const steps = lab.id === 'research-verification'
    ? '<p class="workflow">Question → Research → Source → Verify → Conclusion</p>' : '';
  const exercise = lab.exercise ? `<section class="panel"><h2>Check this citation</h2><blockquote>${escape(lab.exercise.citation)}</blockquote><p>${escape(lab.exercise.question)}</p>${disclosure('Reveal the answer', `<p>${escape(lab.exercise.answer)}</p>`)}</section>` : '';
  const optional = list(lab.practice) + (lab.extension ? `<div class="actions">${lab.extension.map(([file, label]) => download(file, label)).join('')}</div>` : '')
    + (lab.optionalTools ? `<div class="actions">${lab.optionalTools.map(([name, url]) => external(name, url)).join('')}</div>` : '')
    + (lab.optionalPrompt ? promptBlock(lab.optionalPrompt[0], promptText(lab.optionalPrompt[1]), 'optional-prompt') : '');
  return `<div class="lab-back"><a class="back" href="#workshop">Workshop activities</a></div>
    <div class="lab-intro"><p class="eyebrow">Lab ${labNumber(lab)} of ${data.labs.length}</p>
      <h1>${escape(lab.name)}</h1><p>${escape(lab.objective)}</p>
      <div class="lab-labels"><span class="tag ${lab.mode === 'Instructor Demo' ? 'demo' : 'hands-on'}">${escape(lab.mode)}</span>
      <span>${lab.minutes} min guided live</span>${levelTag('Essential')}</div>
    </div>
    <div class="lesson">
      <section class="panel start-panel">
        <h2>What you need</h2><p>${escape(lab.need)}</p>
        <div class="actions">${lab.tools.map(([name, url], i) => external('Open ' + name, url, i ? 'secondary' : 'primary')).join('')}</div>
        ${lab.materials.length ? `<h3>Materials</h3><div class="actions">${lab.materials.map(([file, label]) => download(file, label)).join('')}</div>` : ''}
      </section>
      <section class="plain-section"><h2>What you’ll learn</h2>${list(lab.objectives)}</section>
      <section class="panel"><h2>Follow the steps</h2>${steps}${list(lab.steps, true)}</section>
      ${lab.prompts.length ? `<section class="panel"><h2>Copy-ready prompts</h2>${lab.prompts.map(([title, text], i) => promptBlock(title, promptText(text), 'lab-prompt-' + i)).join('')}</section>` : ''}
      ${lab.builder ? disclosure(lab.builder === 'assistant' ? 'Personal Assistant Prompt Builder' : 'Tutor Prompt Builder', builder(lab.builder)) : ''}
      ${exercise}
      <section class="panel"><h2>Expected result</h2><p>${escape(lab.result)}</p>
        <fieldset data-lab-checks="${lab.id}"><legend>Completion checklist</legend>
          ${lab.check.map(([id, label]) => `<label class="check"><input type="checkbox" value="${id}" ${progress[lab.id].includes(id) ? 'checked' : ''}><span>${escape(label)}</span></label>`).join('')}
        </fieldset>
        <p class="muted" id="check-status" role="status"></p>
      </section>
      ${disclosure('Troubleshooting', list(lab.help))}
      ${disclosure('Optional practice', optional)}
    </div>
    <nav class="lab-navigation" aria-label="Lab navigation">
      ${prev ? `<a class="btn secondary" href="${labHref(prev)}">Previous: Lab ${labNumber(prev)}</a>` : '<a class="btn secondary" href="#workshop">Workshop activities</a>'}
      ${next ? `<a class="btn" href="${labHref(next)}">Next: Lab ${labNumber(next)}</a>` : '<a class="btn" href="#workshop">Back to workshop progress</a>'}
    </nav>`;
}

function normalized(value) {
  return String(value ?? '').normalize('NFKD').replace(/[\p{M}\u0640]/gu, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const studentKeywords = [
  [/medical|health|medicine|nursing|تمريض|طبي|صحه/, 'تمريض طبي طب صحة علوم صحية research صحة تمريض'],
  [/notebook|نو[تط]بوك|دفتر/, 'NotebookLM Gemini Notebook نوتبوك دفتر المحاضرات'],
  [/schedul|reminder|automation|agent|جدول|جدوله|اتمته|تذكير|وكيل/, 'جدولة موعد تذكير أتمتة وكيل جدول'],
  [/study|learning|lecture|student|دراس|مذاكر|محاضر|تعلم/, 'دراسة مذاكرة تعلم محاضرات تعليم جامعة طالب'],
  [/exam|quiz|test|امتحان|اختبار/, 'امتحان اختبار مراجعة أسئلة'],
  [/research|pubmed|بحث|باحث/, 'بحث باحث أبحاث بحثية PubMed'],
  [/citat|reference|verify|استشهاد|مراجع|تحقق|اقتباس/, 'مراجع مرجع اقتباس استشهاد تحقق'],
  [/simulation|محاكاه/, 'محاكاة simulation'],
];

function searchable(...parts) {
  const base = normalized(parts.flat().join(' '));
  return [base, ...studentKeywords.filter(([pattern]) => pattern.test(base)).map(([, words]) => normalized(words))].join(' ');
}

function withQuery(path, params) {
  const query = new URLSearchParams(params).toString();
  return '#' + path + (query ? '?' + query : '');
}

function directory(id, items, fields = [['category', 'Category']]) {
  const filter = ([key, label]) => {
    const values = [...new Set(items.flatMap(item => item[key] ?? []))].sort((a, b) => a.localeCompare(b));
    return `<div><label for="${id}-${key}">${escape(label)}</label><select id="${id}-${key}" name="${key}"><option value="">All</option>
      ${values.map(value => `<option value="${escape(value)}">${escape(value)}</option>`).join('')}</select></div>`;
  };
  return `<form id="${id}-filters" class="directory-controls" role="search" aria-label="Filter ${id}">
    <div class="search-field"><label for="${id}-search">Search ${id}</label>
    <div class="search-line"><input id="${id}-search" name="q" type="search" autocomplete="off" dir="auto" placeholder="Search in English or Arabic">
    <button class="ghost" type="reset">Clear</button></div></div>
    <div class="filters filter-primary">${fields.slice(0, 2).map(filter).join('')}</div>
    ${fields.length > 2 ? disclosure('More filters', `<div class="filters">${fields.slice(2).map(filter).join('')}</div>`) : ''}
  </form>
  <p class="result-count muted" id="${id}-count" role="status"></p>
  <div id="${id}-results" class="results"></div>
  <button id="${id}-more" type="button" class="ghost more-results" hidden>Show more results</button>`;
}

function setupDirectory(id, items, showCard, params, fields = [['category', 'Category']]) {
  const form = $('#' + id + '-filters');
  const search = $('#' + id + '-search');
  const results = $('#' + id + '-results');
  const more = $('#' + id + '-more');
  const controls = fields.map(([key]) => [key, form.elements.namedItem(key)]);
  const indexed = items.map(item => [item, searchable(
    item.title, item.name, item.provider, item.collection, item.category, item.when,
    item.use_ar, item.historicalArabic, item.topic, item.use, item.tools, item.discipline,
    item.difficulty, item.inputType, item.outputType, item.result, item.inputs, item.example)]);
  search.value = params.get('q') || '';
  for (const [key, control] of controls) control.value = params.get(key) || '';
  if (controls.slice(2).some(([, control]) => control.value)) $('details', form).open = true;
  let limit = pageSize;
  let matches = [];

  const draw = () => {
    const shown = Math.min(limit, matches.length);
    $('#' + id + '-count').textContent = `Showing ${shown} of ${matches.length} ${id}`;
    results.innerHTML = shown ? matches.slice(0, limit).map(item => showCard(item)).join('')
      : '<div class="panel"><p>No matches. Try broader terms or clear your filters.</p></div>';
    more.hidden = shown >= matches.length;
  };
  const update = sync => {
    const terms = normalized(search.value).split(' ').filter(Boolean);
    const values = controls.filter(([, control]) => control.value).map(([key, control]) => [key, control.value]);
    matches = indexed.filter(([item, content]) => terms.every(term => content.includes(term))
      && values.every(([key, value]) => Array.isArray(item[key]) ? item[key].includes(value) : item[key] === value))
      .map(([item]) => item);
    limit = pageSize;
    if (sync) history.replaceState(null, '', withQuery(id, [...(search.value.trim() ? [['q', search.value.trim()]] : []), ...values]));
    draw();
  };
  form.addEventListener('submit', event => { event.preventDefault(); update(true); });
  search.addEventListener('input', () => update(true));
  form.addEventListener('change', event => { if (event.target.tagName === 'SELECT') update(true); });
  form.addEventListener('reset', () => requestAnimationFrame(() => {
    search.value = '';
    for (const [, control] of controls) control.selectedIndex = 0;
    update(true);
    search.focus();
  }));
  more.addEventListener('click', () => {
    const last = limit;
    limit += pageSize;
    draw();
    const firstNewResult = results.children[last];
    firstNewResult?.querySelector('a')?.focus();
  });
  update(false);
}

function toolCard(tool, title = tool.name) {
  return `<article class="panel result-card"><p class="category">${escape(tool.category)}</p><h2>${title === tool.name ? `<a href="#tool/${escape(tool.id)}">${escape(title)}</a>` : escape(title)}</h2>
    <p>${escape(tool.use)}</p><p class="arabic" lang="ar" dir="rtl">${escape(tool.use_ar)}</p>
    <p><strong>Try it.</strong> ${escape(tool.example)}</p>
    ${tool.historicalExample ? disclosure('Original practice example', `<p>${escape(tool.historicalUse)}</p><p>${escape(tool.historicalExample)}</p>`) : ''}
    ${disclosure('Access and privacy', `<p>${escape(tool.access)}</p><p>${escape(tool.privacy)}</p>${tool.source ? `<p><a href="${escape(safeExternal(tool.source))}" target="_blank" rel="noopener noreferrer">Official access details <span class="sr-only">(opens in a new tab)</span></a></p>` : ''}`)}
    <div class="actions">${external('Open ' + tool.name, tool.url)}</div></article>`;
}

function cheatSheet() {
  const guide = data['cheat-sheet'];
  const pairs = guide.weak_vs_effective.map(item => `<dt>${escape(item.weak)}</dt><dd>${escape(item.effective)}</dd>`).join('');
  return disclosure('Prompt engineering reference', `
    <h3>Five parts of a useful prompt</h3>
    <dl class="prompt-guide">${guide.formula.map(({name, description_ar, example}) => `<div><dt>${escape(name)} <span lang="ar" dir="rtl">${escape(description_ar)}</span></dt><dd>${escape(example)}</dd></div>`).join('')}</dl>
    <p><strong>Combined example.</strong> Act as a nursing educator. I am a first-year student. Explain the respiratory system using simple language and only the attached lecture. Include a summary table and five practice questions.</p>
    <h3>Beginner AI example</h3><dl class="prompt-guide">${guide.currentFormula.map(([part, ar, example]) => `<div><dt>${escape(part)} <span lang="ar" dir="rtl">${escape(ar)}</span></dt><dd>${escape(example)}</dd></div>`).join('')}</dl>
    <h3>Techniques</h3>${list(guide.techniques.map(item => item.name + ' — ' + item.description))}
    <h3>Weak and improved prompts</h3><dl class="metadata">${pairs}</dl>
    <h3>Reusable instructions</h3>${guide.instructions.map(({name,text}, index) => promptBlock(name, text, 'instruction-' + index)).join('')}
    <h3>Improve and verify</h3><p>${escape(guide.cycle.join(' → '))}</p>
    ${smallChecks('prompt-checklist', 'Before sending a prompt', guide.checklist)}`);
}

function promptsPage() {
  return sectionTitle('Prompt Library', 'Find a template by objective, tool, or expected output. Open it to see what to supply, how to check the result, and what to ask next.') +
    `<div class="prompt-support">${cheatSheet()}
      ${disclosure('Build a prompt from scratch', builder('general'))}</div>` +
    directory('prompts', data.prompts, PROMPT_FILTERS);
}

function promptCard(item) {
  return `<article class="panel result-card prompt-card"><p class="category">${escape(item.collection)} <span>· ${escape(item.difficulty)}</span></p>
    <h2><a href="#prompt/${escape(item.id)}">${escape(item.title)}</a></h2><p>${escape(item.when)}</p>
    <p lang="ar" dir="rtl" class="arabic">${escape(item.use_ar)}</p>
    <p class="muted small">${escape(item.tools.slice(0, 2).join(' · '))}</p>
    <button type="button" class="ghost" data-copy-prompt="${escape(item.id)}" aria-label="Copy prompt: ${escape(item.title)}">Copy prompt</button></article>`;
}

function promptPage(item) {
  if (!item) return missing();
  const label = item.title;
  const key = promptDraftKey(item.id);
  const saved = read(key, null);
  const draft = typeof saved === 'string' ? saved : item.prompt;
  return `<div class="reading">
    <a class="back" href="${withQuery('prompts', {collection: item.collection})}">Browse ${escape(item.collection)} prompts</a>
    <p class="category">${escape(item.collection)} · ${escape(item.difficulty)}</p>
    ${sectionTitle(label, item.when)}
    <p class="arabic" lang="ar" dir="rtl">${escape(item.use_ar)}</p>
    <section class="panel"><h2>Before you copy</h2>
      <dl class="metadata">
        <dt>Suitable tools</dt><dd>${escape(item.tools.join(' · '))}</dd>
        <dt>Required inputs</dt><dd>${escape(item.inputs.join(' · '))}</dd>
        <dt>Expected output</dt><dd>${escape(item.result)}</dd>
      </dl></section>
    <section class="panel prompt-editor"><h2>Prompt</h2>
      <label for="prompt-draft">Editable prompt</label>
      <p id="prompt-draft-help" class="muted small">Drafts are saved only in this browser when browser storage is available. Do not enter sensitive patient or personal information.</p>
      <p id="prompt-draft-status" class="muted small" role="status">${temporaryStorage.has(key) ? sessionDraftNotice : ''}</p>
      <textarea id="prompt-draft" data-draft="${escape(item.id)}" aria-describedby="prompt-draft-help prompt-draft-status" rows="15" spellcheck="false" dir="auto">
${escape(draft)}</textarea>
      <div class="actions"><button type="button" data-copy="prompt-draft">Copy edited prompt</button>
      <button type="button" class="ghost" data-copy-prompt="${escape(item.id)}">Copy original template</button>
      <button type="button" class="ghost" data-reset-prompt="${escape(item.id)}">Reset to original</button></div>
    </section>
    <section class="panel"><h2>Check the result</h2><dl class="metadata">
      <dt>Verify</dt><dd>${escape(item.verification)}</dd>
      <dt>Example of the expected output</dt><dd>${escape(item.example)}</dd>
      <dt>Common mistake</dt><dd>${escape(item.mistake)}</dd>
      <dt>Try next</dt><dd>${escape(item.followUp)}</dd>
    </dl></section>
    ${item.originalPrompt || item.workshopText ? disclosure(item.originalPrompt ? 'Original short prompt' : 'Workshop short prompt',
      promptBlock('Copy-ready short version', item.originalPrompt || item.workshopText, 'short-prompt')) : ''}
  </div>`;
}

const extLabHref = id => '#learn/lab/' + id;
const labsExtended = () => data['extended-labs'];
const topics = () => data.topics;
const topicHref = (id, section) => '#topic/' + id + (section ? '/' + section : '');
const arabic = value => `<p class="arabic" lang="ar" dir="rtl">${escape(value)}</p>`;
const levelTag = value => `<span class="tag learning-tag">${escape(value)}</span>`;
const textLink = (label, url) => url.startsWith('#') ? `<a href="${escape(url)}">${escape(label)}</a>` : external(label, url);
const quickPaths = [
  ['Workshop Path', 'Follow five guided activities during the 55-minute ENSAA practical session.', '#workshop', '55 min · guided'],
  ['Complete Learning Hub', 'Explore all eight labs, specialist guides, and independent projects at your own pace.', '#learn', '8 labs · self-paced'],
];

function home() {
  return `<section class="hub-hero">
    <div class="hero-content">
      <p class="eyebrow">GET EdTech · ${escape(data.session.audience)}</p>
      <h1>AI Learning Hub</h1>
      <p>Practical AI for your lectures, exams, and research. Start with the workshop or choose the skill you need today.</p>
      <form class="home-search" action="#search" role="search" aria-label="Search the learning hub" data-global-search>
        <label for="home-query" class="sr-only">Search the learning hub in English or Arabic</label>
        <div class="search-line"><input id="home-query" name="q" type="search" autocomplete="off" dir="auto" placeholder="English or Arabic"><button type="submit">Search</button></div>
        <p class="search-caption">Try <a href="${withQuery('search', {q:'PubMed'})}">PubMed</a>, <a href="${withQuery('search', {q:'Gemini Notebook'})}">Gemini Notebook</a>, or <a href="${withQuery('search', {q:'جدولة'})}" lang="ar" dir="rtl">جدولة</a></p>
      </form>
    </div>
    <section class="hero-paths" aria-labelledby="choose-path">
      <h2 id="choose-path">Choose a learning path</h2>
      <div class="path-grid">${quickPaths.map(([title,desc,href,tag],index) => `<article class="path-card ${index ? 'path-complete' : 'path-workshop'}">
        <p class="category">${escape(tag)}</p><h3><a href="${href}">${escape(title)}</a></h3><p>${escape(desc)}</p>
      </article>`).join('')}</div>
    </section>
  </section>
  <section class="section" aria-labelledby="study-interest">
    <div class="section-header"><h2 id="study-interest">Explore by goal</h2></div>
    <div class="topic-grid">${topics().map(topicTile).join('')}</div>
  </section>`;
}

function topicTile(topic) {
  return `<article class="panel topic-card">${levelTag(topic.level)}
    <h3><a href="${topicHref(topic.id)}">${escape(topic.title)}</a></h3>
    <p>${escape(topic.description)}</p></article>`;
}

function smallChecks(key, title, labels) {
  const stored = read(key, []);
  return `<fieldset data-practice-checks="${escape(key)}"><legend>${escape(title)}</legend>
    ${labels.map((label, index) => `<label class="check"><input type="checkbox" value="${index}"${Array.isArray(stored) && stored.includes(index) ? ' checked' : ''}> ${escape(label)}</label>`).join('')}
    <p class="muted small" role="status"></p></fieldset>`;
}

function completeHub() {
  const count = labsExtended().filter(lab => {
    const stored = read('lab-' + lab.id, []);
    return Array.isArray(stored) && lab.check.every((_, index) => stored.includes(index));
  }).length;
  return sectionTitle('Complete Learning Hub', 'Start with any lab or specialist topic. Each lab includes instructions, materials, and a result you can check.') +
    `<section class="section" aria-labelledby="find-topic"><div class="section-header"><h2 id="find-topic">Specialist topics</h2></div>
      <div class="topic-grid">${topics().map(topicTile).join('')}</div></section>
    <section class="section" aria-labelledby="self-labs"><div class="section-header"><h2 id="self-labs">Eight labs</h2>
      <p id="extended-count">${count} of ${labsExtended().length} labs completed in this browser.</p></div>
      <ol class="lab-list">${labsExtended().map(lab => `<li><article class="lab-row"><span class="lab-num">Lab ${escape(lab.id)}</span>
        <div><h3><a href="${extLabHref(lab.id)}">${escape(lab.name)}</a></h3><p>${escape(lab.objective)}</p></div>
        <div class="lab-meta">${levelTag(lab.level)} <span>About ${lab.minutes} min</span></div></article></li>`).join('')}</ol>
    </section>
    <section class="panel end-card"><div><h2>Final Challenge</h2><p>Use the workflow on a topic from your own course. Ten minutes, with a downloadable record.</p></div><a class="btn" href="#challenge">Open challenge</a></section>`;
}

const labTopics = {
  '02': ['notebook'], '03': ['research'], '04': ['notebook', 'assistant'], '06': ['assistant'],
  '07': ['assistant'], '08': ['deep-research', 'research'],
};

function predictionPractice() {
  return `<section class="panel"><h2>Try two prediction exercises</h2><p>These classroom examples use a simple number pattern and plausible sentence continuations.</p>
    <form id="prediction-form"><label for="pattern-answer">Assuming another +2°C step, what comes after 25, 27, 29, 31?</label>
      <div class="search-line"><input id="pattern-answer" type="number" inputmode="decimal" required>
      <button class="ghost" type="submit">Check prediction</button></div><p id="pattern-result" role="status"></p></form>
    <label for="sentence-completion">Complete “Once upon a …”</label>
    <select id="sentence-completion"><option value="">Choose a completion</option><option>time</option><option>car</option><option>book</option></select>
    <p id="sentence-result" role="status"></p>
    <p>Then change the rest of the sentence. A plausible continuation depends on the context.</p></section>`;
}

function extendedLab(lab) {
  const idx = labsExtended().indexOf(lab);
  const previous = labsExtended()[idx - 1];
  const next = labsExtended()[idx + 1];
  return `<div class="reading">
    <a class="back" href="#learn">All eight labs</a>
    <p class="category">Lab ${lab.id} · About ${lab.minutes} min</p>
    ${sectionTitle(lab.name, lab.objective)} ${arabic(lab.arabic)}
    <div class="actions">${levelTag(lab.level)}${lab.workshop ? `<a href="#lab/${lab.workshop}">Open related workshop activity</a>` : ''}</div>
    <section class="panel start-panel"><h2>What you need</h2><div class="actions">${lab.tools.map(([title,url]) => external(title, url)).join('')}</div>
      <ul class="file-list">${lab.materials.map(file => `<li>${download('materials/' + file, fileLabels[file] || file)}</li>`).join('')}</ul>
      <p>${escape(lab.safety)}</p></section>
    <section class="panel"><h2>Follow the steps</h2>${list(lab.steps, true)}</section>
    ${lab.id === '01' ? predictionPractice() : ''}
    ${lab.id === '07' ? disclosure('Build a personal academic assistant', builder('academic')) : ''}
    ${disclosure('Copy-ready prompts', lab.prompts.map(([name, body], i) => promptBlock(name, body, 'extended-prompt-' + i)).join(''))}
    <section class="panel"><h2>Expected result</h2><p>${escape(lab.deliverable)}</p>${smallChecks('lab-' + lab.id, 'Completion checklist', lab.check)}</section>
    ${disclosure('Try the extension', `<p>${escape(lab.challenge)}</p>`)}
    ${labTopics[lab.id] ? `<section class="panel"><h2>Related guides</h2><ul class="file-list">${labTopics[lab.id].map(id => `<li><a href="${topicHref(id)}">${escape(topics().find(topic => topic.id === id).title)}</a></li>`).join('')}</ul></section>` : ''}
    <nav class="lab-navigation" aria-label="Complete lab navigation">${previous ? `<a class="btn secondary" href="${extLabHref(previous.id)}">Previous lab</a>` : '<a class="btn secondary" href="#learn">All eight labs</a>'}
    ${next ? `<a class="btn" href="${extLabHref(next.id)}">Next lab</a>` : '<a class="btn" href="#challenge">Final Challenge</a>'}</nav></div>`;
}

const fileLabels = {
  'fruit-dataset.zip': 'Fruits Dataset — Apple vs Banana (ZIP)',
  'pets-dataset.zip': 'Pets Dataset — Cat vs Dog (ZIP)',
  'model-test-log.md': 'Held-out image test log',
  'original-prediction-practice.md': 'Pattern and sentence practice',
  'prediction-exercises.md': 'Optional held-out prediction practice',
  'active-recall-lecture.pdf': 'Active Recall & Spaced Repetition (PDF)',
  'active-recall-lecture.txt': 'Active Recall & Spaced Repetition (TXT)',
  'sleep-research-worksheet.md': 'Sleep and academic performance worksheet',
  'sleep-claim-exercise.md': 'Sleep performance claim-check exercise',
  'prepared-research-brief.md': 'Prepared AI tutoring research brief',
  'research-worksheet.md': 'AI tutoring verification worksheet',
  'fact-check-exercise.md': 'Fabricated AI tutoring citation exercise',
  'exam-schedule-scenario.txt': 'Fictional exam timetable',
  'study-writing-sample.txt': 'Original study-habits writing sample',
  'sample-schedule.txt': 'Seven-day AI learning plan',
};

function topicPage(topic) {
  return `<div class="reading topic-page">
    <a class="back" href="#learn">Complete Learning Hub</a><p class="category">${escape(topic.level)}</p>
    ${sectionTitle(topic.title, topic.description)}${arabic(topic.arabic)}
    <nav class="topic-index panel" aria-label="On this page"><h2>Work through this topic</h2>
      <ol>${topic.sections.map(section => `<li><a href="${topicHref(topic.id, section.id)}">${escape(section.title)}</a></li>`).join('')}</ol>
    </nav>
    ${topic.sections.map(section => `<section class="panel topic-section" tabindex="-1" id="${escape(section.id)}">
      <h2>${escape(section.title)}</h2><p>${escape(section.intro)}</p>${list(section.steps,true)}
      ${section.code ? `<pre class="prompt" id="topic-query">${escape(section.code)}</pre><button class="ghost" type="button" data-copy="topic-query">Copy PubMed query</button>` : ''}
      ${section.prompts.length ? `<h3>Try a prompt</h3><ul class="inline-list">${section.prompts.map(id => `<li><a href="#prompt/${escape(id)}">${escape(promptById.get(id).title)}</a></li>`).join('')}</ul>` : ''}
      ${section.links.length ? disclosure('Sources and tool links', `<div class="actions">${section.links.map(([name,url]) => textLink(name,url)).join('')}</div>`) : ''}
    </section>`).join('')}
    <section class="panel"><h2>Continue practicing</h2><ul class="file-list">
      ${topic.downloads.map(([file, title]) => `<li>${download(file,title)}</li>`).join('')}</ul>
      <a class="btn" href="${withQuery('prompts', {collection: topic.collection})}">Browse this prompt collection</a>
      ${topic.id === 'assistant' ? '<p><a href="#roadmaps/productivity">Open the student productivity guide</a></p>' : ''}
    </section></div>`;
}

function challengePage() {
  const challenge = data['final-challenge'];
  return `<div class="reading"><a class="back" href="#learn">Complete Learning Hub</a>
    <p class="category">Optional practice · ${challenge.minutes} min</p>
    ${sectionTitle(challenge.title, 'Choose a topic in your own course and go from a first prompt to a verified explanation.')}
    <section class="panel"><h2>Follow the steps</h2>${list(challenge.steps.map(step => step.action + ' (' + step.minutes + ' min)'), true)}
      <p>${escape(challenge.note)}</p></section>
    <form class="panel" id="challenge-form"><h2>Record your work</h2><p>Use non-sensitive study notes. Download your record before leaving.</p>
      <div class="record-fields">${challenge.record.map((label,i) => `<label>${escape(label)}<textarea name="record-${i}" rows="2" dir="auto"></textarea></label>`).join('')}</div>
      <button type="submit">Download my notes</button></form>
    <section class="panel"><h2>Check your work</h2>${smallChecks('final-challenge', 'Self-assessment', challenge.self_check)}</section>
  </div>`;
}

function productivityGuide() {
  const productivity = data.productivity;
  return `<section class="section" id="productivity" tabindex="-1"><div class="section-header"><h2>AI Productivity Guide</h2></div>
    ${list(productivity.daily.map(item => item.period + ' — ' + item.action))}
    ${disclosure('Six planning frameworks', `<dl class="metadata">${productivity.frameworks.map(({name,description}) => `<dt>${escape(name)}</dt><dd>${escape(description)}</dd>`).join('')}</dl>`)}
    ${disclosure('Reuse the planning prompt', promptBlock('Productivity assistant', productivity.prompt, 'productivity-prompt'))}
    ${disclosure('Seven-day workflow challenge', smallChecks('productivity-challenge','Mark each day when complete',productivity.challenge) +
      '<p>What did you complete or learn? What did you verify? Which tasks should you do yourself, delegate or remove? What will you change next week?</p>')}
    <p><a href="#topic/assistant">Open Personal Assistant & Automation</a></p>
  </section>`;
}

function roadmapsPage() {
  const roadmap = data.roadmaps;
  return sectionTitle('Learning Roadmaps', 'Choose the next skill that fits your goals. Use the quick path or check off detailed milestones.') +
    `<div class="reading">
      <section><h2>Start here</h2>${roadmap.quickTracks.map(track => disclosure(track.title, `<p>${escape(track.audience)}</p>${list(track.steps,true)}`)).join('')}</section>
      <section><h2>Detailed tracks</h2>${roadmap.tracks.map(track => disclosure(track.title,
        `<p>${escape(track.audience)}</p>${smallChecks('roadmap-' + track.id, 'Milestones', track.milestones.map(([name, detail]) => name + ' — ' + detail))}`)).join('')}</section>
      <section class="panel"><h2>30-day challenge</h2>${list(roadmap.challenge.map(week => week.week + ' — ' + week.focus + '. ' + week.project))}</section>
      <section class="panel"><h2>Project ideas</h2>${list(roadmap.projects.map(project => project.name + ' · ' + project.level))}
        <p>The temperature activity uses toy values and a conditional pattern. Use the authentic archives for image projects.</p></section>
      ${productivityGuide()}
    </div>`;
}

const resourceFilters = [['category','Category'], ['level','Level'], ['language','Language']];
const toolFilters = [['category','Category']];
function resourcesPage() {
  return sectionTitle('Learning Resources', 'Download the guides and worksheets, then browse courses and official references.') +
    `<section class="panel start-panel" id="starter-pack" tabindex="-1"><h2>Student Starter Pack</h2>
      <p>The complete edition includes all eight labs, the prompt collections, the toolkit, and the independent challenge. The ZIP adds editable workbooks and the approved photo archives.</p>
      <div class="actions">${download(pack + '.pdf', 'Download Starter Pack PDF')}${download(pack + '.zip', 'Download Starter Pack ZIP')}</div>
    </section>
    <section class="section"><h2>Workshop downloads</h2><div class="actions">${download(quickStart, 'Workshop Quick Start (PDF)')}
      ${download('downloads/workshop-quick-start.md','Workshop Quick Start (editable)')}</div></section>
    <section class="section"><h2>Download by goal</h2><div class="download-grid">
      ${topics().map(topic => disclosure(topic.title, `<ul class="file-list">${topic.downloads.map(([file,title]) => `<li>${download(file,title)}</li>`).join('')}</ul>`)).join('')}
      ${disclosure('Instructor and assessment materials', `<ul class="file-list">
        <li>${download('downloads/instructor-guide.md','Instructor guide')}</li>
        <li>${download('materials/model-test-log.md','Model test log')}</li>
        <li>${download('materials/research-worksheet.md','Research verification worksheet')}</li></ul>`)}
    </div></section>
    <section class="section"><h2>Practice and projects</h2>
      <div class="actions"><a class="btn secondary" href="#roadmaps">Learning Roadmaps</a><a class="btn secondary" href="#challenge">Final Challenge</a></div>
      ${disclosure('Create a learning visual', `<p>Use the AI study guide to sketch a one-page visual that explains training and prediction. Try Canva, Gamma or Napkin AI, or draw it yourself. Match each claim to a passage and credit the guide.</p>
        <div class="actions"><a href="${extLabHref('05')}">Open the creation lab</a>${download('materials/writing-sample.txt', 'Download a draft for editing')}</div>`, 'visual-practice')}
      ${disclosure('Teach back one idea', `<p>Choose one AI concept, explain it from memory in three sentences, and check one claim against the AI study guide. Note what you changed after checking.</p>${download('materials/ai-for-learning.txt', 'Download AI study guide (text)')}`, 'teach-back')}
    </section>
    <section class="section"><h2>Resource library</h2>${directory('resources', data.resources, resourceFilters)}</section>`;
}

const resourceCard = item => `<article class="panel result-card"><p class="category">${escape(item.category)}</p><h3>${escape(item.name)}</h3>
  <p class="muted">${escape([item.provider,item.level,item.language].filter(Boolean).join(' · '))}</p><p>${escape(item.topic)}</p>
  ${item.historicalTopic && item.historicalTopic !== item.topic ? `<p>${escape(item.historicalTopic)}</p>` : ''}
  ${item.access ? `<p class="muted">${escape(item.access)}</p>` : ''}<div class="actions">${external('Open resource', item.url)}</div></article>`;

function searchPage(params) {
  const query = params.get('q') || '';
  return sectionTitle('Search the learning hub', 'Search in English or Arabic across labs, topics, prompts, tools, and resources.') +
    `<form role="search" aria-label="Search the learning hub" data-global-search>
      <label for="global-query">Search the learning hub</label><div class="search-line"><input id="global-query" name="q" type="search" autocomplete="off" value="${escape(query)}" dir="auto"><button type="submit">Search</button></div>
    </form><p id="global-count" role="status" class="muted"></p><div class="results" id="global-results"></div>
    <button id="global-more" type="button" class="ghost more-results" hidden>Show more results</button>`;
}

function setupGlobalSearch(params) {
  const make = (title, desc, extra, type, href) => ({title, desc, type, href,
    arabicLine: extra.find(item => typeof item === 'string' && /[\u0600-\u06ff]/u.test(item)),
    primary: normalized(title), core: normalized([title,desc,...extra].join(' ')), searchable: searchable(title,desc,extra)});
  const entries = [
    ...labsExtended().map(lab => make(lab.name, lab.objective, [lab.arabic,lab.level], 'Lab', extLabHref(lab.id))),
    ...topics().flatMap(topic => [
      make(topic.title, topic.description, [topic.arabic], 'Topic', topicHref(topic.id)),
      ...topic.sections.map(section => make(section.title, section.intro, [topic.arabic,topic.title], topic.title, topicHref(topic.id,section.id))),
    ]),
    ...data.prompts.map(p => make(p.title, p.when, [p.use_ar,p.collection,p.category,...p.tools], 'Prompt', '#prompt/' + p.id)),
    ...data.tools.map(t => make(t.name,t.use,[t.use_ar,t.category,t.example], 'Tool', '#tool/' + t.id)),
    ...data.resources.map(r => make(r.name,r.topic,[r.provider,r.category,r.language], 'Resource', withQuery('resources',{q:r.name}))),
    make('Workshop Path', 'Five guided activities for ENSAA', ['الورشة'], 'Learning path','#workshop'),
    make('Final Challenge', 'Ten-minute independent practice', ['التحدي النهائي'], 'Challenge','#challenge'),
    make('Student Starter Pack', 'Complete handbook, workbooks and datasets', ['دليل الطالب تحميل'], 'Downloads','#resources/starter-pack'),
    make('Learning Roadmaps','Milestones, 30-day challenge and projects',['مسار تعلم'],'Guide','#roadmaps'),
  ];
  const input = $('#global-query');
  const result = $('#global-results');
  const status = $('#global-count');
  const more = $('#global-more');
  let matches = [];
  let limit = pageSize;
  function results() {
    status.textContent = input.value.trim() ? `Showing ${Math.min(limit,matches.length)} of ${matches.length} results` : 'Enter a topic, tool, or learning goal.';
    result.innerHTML = matches.slice(0,limit).map(row => `<article class="panel result-card"><p class="category">${escape(row.type)}</p>
      <h2><a href="${escape(row.href)}">${escape(row.title)}</a></h2><p>${escape(row.desc)}</p>
      ${row.arabicLine && /[\u0600-\u06ff]/u.test(input.value) ? arabic(row.arabicLine) : ''}</article>`).join('');
    if (input.value.trim() && !matches.length) result.innerHTML = '<div class="panel"><p>No matches. Try a shorter query, such as PubMed, lab, or محاضرة.</p></div>';
    more.hidden = matches.length <= limit;
  }
  function update(sync) {
    const phrase = normalized(input.value);
    const terms = phrase.split(' ').filter(Boolean);
    matches = terms.length ? entries.filter(e => terms.every(term => e.searchable.includes(term))).map(e => ({
      ...e, score: (e.primary === phrase ? 100 : 0) + terms.reduce((n, term) => n + (e.primary.includes(term) ? 8 : e.core.includes(term) ? 3 : 1),0)
    })).sort((a,b) => b.score - a.score) : [];
    limit = pageSize;
    if (sync) history.replaceState(null, '', withQuery('search', input.value.trim() ? {q:input.value.trim()} : {}));
    results();
  }
  input.addEventListener('input', () => update(true));
  more.addEventListener('click', () => {
    const old = limit;
    limit += pageSize;
    results();
    result.children[old]?.querySelector('a')?.focus();
  });
  update(Boolean(params.get('q')));
}

function resolveRoute() {
  const [path, query] = location.hash.slice(1).split('?');
  const [page, id, detail, extra] = (path || 'home').split('/');
  if (extra !== undefined) return {page: 'missing'};
  const params = new URLSearchParams(query);
  if (page === 'lab' && Object.hasOwn(legacyLabs, id) && !detail) return {page: 'extended-lab', id, params};
  if (page === 'learn' && id === 'lab' && detail) return {page: 'extended-lab', id: detail, params};
  if (page === 'topic' && id) return {page, id, anchor: detail, params};
  if (page === 'resources' && !detail && (!id || ['starter-pack','visual-practice','teach-back'].includes(id))) return {page, anchor: id, params};
  if (page === 'roadmaps' && !detail && (!id || id === 'productivity')) return {page, anchor: id, params};
  if (detail) return {page:'missing', params};
  if (['lab','prompt','tool'].includes(page)) return {page,id,params};
  if (!id && ['home','workshop','learn','labs','tools','prompts','challenge','search'].includes(page)) {
    return {page: page === 'labs' ? 'learn' : page, params};
  }
  return {page: 'missing', params};
}

function updateChecklist() {
  const fieldset = $('[data-lab-checks]');
  if (!fieldset) return;
  const lab = data.labs.find(item => item.id === fieldset.dataset.labChecks);
  $$('input', fieldset).forEach(input => { input.checked = progress[lab.id].includes(input.value); });
  $('#check-status').textContent = isDone(lab) ? 'Lab complete. Your progress is up to date.' : `${progress[lab.id].length} of ${lab.check.length} items checked`;
}

function render(focus = true) {
  const {page, id, anchor, params} = resolveRoute();
  const activePage = {'lab':'workshop','extended-lab':'learn','topic':'learn',
    'prompt':'prompts','tool':'tools','challenge':'learn','roadmaps':'resources'}[page] || page;
  $$('.site-header nav a').forEach(link => {
    if (link.hash === '#' + activePage) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  switch (page) {
    case 'home': main.innerHTML = home(); break;
    case 'workshop': main.innerHTML = workshop(); break;
    case 'learn': main.innerHTML = completeHub(); break;
    case 'extended-lab': {
      const lab = labsExtended().find(item => item.id === id);
      main.innerHTML = lab ? extendedLab(lab) : missing();
      break;
    }
    case 'lab': {
      const lab = data.labs.find(item => item.id === id);
      main.innerHTML = lab ? labPage(lab) : missing();
      break;
    }
    case 'tools':
      main.innerHTML = sectionTitle('AI Tools', 'Choose a tool by what you need to do. Each entry includes a practice example and access notes.') +
        directory('tools', data.tools, toolFilters);
      setupDirectory(page, data.tools, toolCard, params, toolFilters);
      break;
    case 'tool': {
      const tool = data.tools.find(item => item.id === id);
      main.innerHTML = tool ? `<div class="reading"><a class="back" href="#tools">AI Tools</a>${sectionTitle(tool.name, tool.use)}${toolCard(tool, 'Tool details')}</div>` : missing();
      break;
    }
    case 'prompts':
      main.innerHTML = promptsPage();
      setupDirectory(page, data.prompts, promptCard, params, PROMPT_FILTERS);
      break;
    case 'prompt': main.innerHTML = promptPage(promptById.get(id)); break;
    case 'resources':
      main.innerHTML = resourcesPage();
      setupDirectory(page, data.resources, resourceCard, params, resourceFilters);
      break;
    case 'roadmaps': main.innerHTML = roadmapsPage(); break;
    case 'challenge': main.innerHTML = challengePage(); break;
    case 'topic': {
      const topic = topics().find(item => item.id === id);
      main.innerHTML = topic && (!anchor || topic.sections.some(section => section.id === anchor)) ? topicPage(topic) : missing();
      break;
    }
    case 'search':
      main.innerHTML = searchPage(params);
      setupGlobalSearch(params);
      break;
    default: main.innerHTML = missing();
  }
  const form = $('[data-builder]');
  if (form) {
    form.addEventListener('input', () => updateBuilder(form));
    updateBuilder(form);
  }
  updateChecklist();
  document.title = page === 'home' ? 'AI Learning Hub | GET EdTech' : `${$('h1', main).textContent} | GET EdTech`;
  if (!focus && !anchor) return;
  const target = anchor ? document.getElementById(anchor) : null;
  if (target?.tagName === 'DETAILS') {
    target.open = true;
    $('summary', target).focus();
  } else if (target) {
    target.focus();
    target.scrollIntoView({block:'start'});
  } else {
    window.scrollTo(0, 0);
    main.focus({preventScroll:true});
  }
}

function missing() {
  return '<h1>Page not found</h1><p><a href="#learn">Return to the Complete Learning Hub</a></p>';
}

async function copyText(target, button) {
  const text = target.value ?? target.textContent;
  try {
    await navigator.clipboard.writeText(text);
    notice('Prompt copied.');
  } catch {
    const scratch = document.createElement('textarea');
    scratch.className = 'clipboard-fallback';
    scratch.value = text;
    document.body.append(scratch);
    scratch.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Keep manual copy available. */ }
    scratch.remove();
    button.focus({ preventScroll: true });
    notice(copied ? 'Prompt copied.' : 'Select the prompt text and copy it manually.');
  }
}

function saveRecord(data, filename) {
  const href = URL.createObjectURL(new Blob([data], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

main.addEventListener('click', event => {
  const copy = event.target.closest('[data-copy], [data-copy-prompt]');
  if (copy) {
    const target = copy.dataset.copy ? document.getElementById(copy.dataset.copy)
      : {value: promptById.get(copy.dataset.copyPrompt).prompt};
    if (target) copyText(target, copy);
    return;
  }
  const reset = event.target.closest('[data-reset-prompt]');
  if (reset) {
    const id = reset.dataset.resetPrompt;
    savePromptDraft(id, null);
    $('#prompt-draft').value = promptById.get(id).prompt;
    notice('Prompt reset.');
  }
});

function savePromptDraft(id, value) {
  const persisted = save(promptDraftKey(id), value, false);
  const status = $('#prompt-draft-status');
  const message = persisted ? '' : sessionDraftNotice;
  if (status.textContent !== message) status.textContent = message;
}

main.addEventListener('input', event => {
  const editor = event.target;
  if (editor.matches('[data-draft]')) savePromptDraft(editor.dataset.draft, editor.value);
});

document.addEventListener('submit', event => {
  const form = event.target;
  if (form.matches('[data-global-search]')) {
    event.preventDefault();
    const query = form.elements.namedItem('q').value.trim();
    const next = withQuery('search', query ? {q:query} : {});
    if (location.hash !== next) location.hash = next;
    return;
  }
  if (form.id === 'prediction-form') {
    event.preventDefault();
    $('#pattern-result').textContent = Number($('#pattern-answer').value) === 33
      ? '33°C follows the assumed +2°C rule.' : 'Try adding 2 to 31. The assumed next value is 33°C.';
  }
  if (form.id === 'challenge-form') {
    event.preventDefault();
    const record = data['final-challenge'].record.map((label, i) =>
      label + ': ' + form.elements.namedItem('record-'+i).value.trim());
    saveRecord(record.join('\n\n') + '\n', 'my-learning-notes.txt');
    notice('Learning notes downloaded.');
  }
});

function savePractice(input, block) {
  const key = block.dataset.practiceChecks;
  const stored = read(key, []);
  const selected = new Set(Array.isArray(stored) ? stored : []);
  const value = Number(input.value);
  if (input.checked) selected.add(value);
  else selected.delete(value);
  const persisted = save(key, [...selected]);
  const count = $$('input:checked', block).length;
  $('[role=status]',block).textContent = `${count} checked. ${persisted ? 'Saved in this browser.' : 'Available on this page.'}`;
}

main.addEventListener('change', event => {
  const input = event.target;
  if (input.id === 'sentence-completion') {
    $('#sentence-result').textContent = input.value === 'time' ? '“Time” is a conventional completion here.'
      : input.value ? 'That word could fit with a different continuation. Try “Once upon a car journey…” to see the role of context.' : '';
    return;
  }
  const practice = input.closest('[data-practice-checks]');
  if (practice && input.matches('input[type=checkbox]')) {
    savePractice(input,practice);
    return;
  }
  const fieldset = input.closest('[data-lab-checks]');
  if (!fieldset) return;
  const id = fieldset.dataset.labChecks;
  progress = normalizeProgress(read(progressKey, progress));
  const checked = new Set(progress[id]);
  if (input.checked) checked.add(input.value);
  else checked.delete(input.value);
  progress[id] = [...checked];
  save(progressKey, progress);
  updateChecklist();
});

window.addEventListener('storage', event => {
  if (event.key === storagePrefix + 'theme' || event.key === null) setTheme(read('theme', 'dark'));
  if (!data) return;
  for (const block of $$('[data-practice-checks]')) {
    const key = block.dataset.practiceChecks;
    if (event.key && event.key !== storagePrefix + key) continue;
    const stored = read(key, []);
    for (const input of $$('input',block)) input.checked = Array.isArray(stored) && stored.includes(Number(input.value));
  }
  if (resolveRoute().page === 'learn' && (!event.key || /^get-edtech:lab-0[1-8]$/.test(event.key))) {
    const count = labsExtended().filter(lab => {
      const stored = read('lab-'+lab.id, []);
      return Array.isArray(stored) && lab.check.every((_, index) => stored.includes(index));
    }).length;
    $('#extended-count').textContent = `${count} of ${labsExtended().length} labs completed in this browser.`;
  }
  if (event.key !== storagePrefix + progressKey && event.key !== null) return;
  progress = normalizeProgress(read(progressKey, null));
  if (resolveRoute().page === 'workshop') {
    const count = completedCount();
    $('#progress-count').textContent = `${count} of ${data.labs.length} workshop activities complete`;
    $('#course-progress').value = count;
    const first = data.labs.find(lab => !isDone(lab)) ?? data.labs[0];
    const start = $('.hero .actions .btn');
    start.href = labHref(first);
    start.textContent = count && count < data.labs.length ? 'Resume workshop' : 'Start workshop';
    $$('.lab-meta > :last-child').forEach((label, index) => {
      const lab = data.labs[index];
      label.textContent = `${lab.minutes} min${isDone(lab) ? ' · Complete' : ''}`;
    });
  } else updateChecklist();
});
window.addEventListener('hashchange', () => { if (data) render(); });

async function loadContent() {
  const entries = await Promise.all(contentFiles.map(async name => {
    const response = await fetch('content/' + name + '.json');
    if (!response.ok) throw new Error(name);
    return [name, await response.json()];
  }));
  data = Object.fromEntries(entries);
  promptById = new Map(data.prompts.map(prompt => [prompt.id, prompt]));
  progress = loadProgress();
  render(Boolean(location.hash));
}

loadContent().catch(() => {
  main.innerHTML = `<h1>The learning hub could not load</h1><p>Check your connection and reload. For local use, open the site through its HTTP server.</p>
    <p>${download(pack + '.pdf', 'Download Starter Pack PDF')}</p><button type="button" id="reload">Reload page</button>`;
  $('#reload').addEventListener('click', () => location.reload());
});
