const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const main = $('#main');
const storagePrefix = 'get-edtech:';
const progressKey = 'lab-progress-v2';
const temporaryStorage = new Map();
const contentFiles = ['labs', 'session', 'tools', 'prompts', 'resources', 'roadmaps', 'cheat-sheet'];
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

function save(key, value) {
  try {
    localStorage.setItem(storagePrefix + key, JSON.stringify(value));
    temporaryStorage.delete(key);
  } catch {
    temporaryStorage.set(key, value);
    notice('Browser storage is unavailable. Changes will last until this page is closed or reloaded.');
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
const practiceHref = '#resources/visual-practice';

function progressSummary() {
  return `<aside class="progress-panel" aria-labelledby="progress-title">
    <h2 id="progress-title">Your progress</h2>
    <p class="progress-count" id="progress-count">${completedCount()} of ${data.labs.length} labs complete</p>
    <progress id="course-progress" aria-labelledby="progress-count" max="${data.labs.length}" value="${completedCount()}"></progress>
    <p class="muted">Your checklist stays in this browser.</p>
  </aside>`;
}

function legacyNotice(id) {
  const legacy = legacyLabs[id];
  if (legacy) return `<p class="callout">This bookmark was for Lab ${escape(id)}, ${escape(legacy[0])}. You’re viewing its updated activity.</p>`;
  if (id === 'challenge') return '<p class="callout">The former Final Challenge is now an optional practice exercise.</p>';
  return '';
}

function home() {
  const first = data.labs.find(lab => !isDone(lab)) ?? data.labs[0];
  const liveMinutes = data.labs.reduce((sum, lab) => sum + lab.minutes, 0);
  return `<section class="hero">
    <div class="hero-content">
      <p class="eyebrow">${escape(data.session.audience)} · GET EdTech</p>
      <h1>AI Literacy &amp;<br> <span>Tools for Learning</span></h1>
      <p>Use AI to learn, study and verify information. Follow the live labs or work at your own pace.</p>
      <div class="actions"><a class="btn" href="${labHref(first)}">${completedCount() && completedCount() < data.labs.length ? 'Continue learning' : 'Start learning'}</a>
      <a class="btn secondary" href="#resources/starter-pack">Student Starter Pack</a></div>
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

function promptBlock(title, text, id) {
  return `<div class="prompt-block"><h3>${escape(title)}</h3>
    <pre class="prompt" id="${escape(id)}">${escape(text)}</pre>
    <button class="ghost" type="button" data-copy="${escape(id)}" aria-label="Copy prompt: ${escape(title)}">Copy prompt</button></div>`;
}

const builderFields = {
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
  const title = type === 'assistant' ? 'Your assistant instructions' : 'Your tutor prompt';
  return `<div class="builder" data-builder="${type}">
    <p>Change any field, then copy your personalized instructions.</p>
    <div class="builder-fields">${builderFields[type].map(([label, value]) => `<label>${escape(label)}<textarea rows="2" maxlength="240">${escape(value)}</textarea></label>`).join('')}</div>
    ${promptBlock(title, '', 'builder-output')}
  </div>`;
}

function updateBuilder(form) {
  const type = form.dataset.builder;
  const values = $$('textarea', form).map((field, index) => field.value.trim() || builderFields[type][index][1]);
  if (type === 'tutor') {
    const [topic, level, language, examples, style] = values;
    $('#builder-output').textContent = `Act as my AI tutor. My level is ${level}. Teach me about ${topic}. Use ${language}, examples from ${examples}, and this learning style: ${style}. Ask one question at a time and wait. Give me a hint if I am stuck, then explain my mistakes before moving on.`;
  } else {
    const [goal, days, time, practice] = values;
    $('#builder-output').textContent = `Act as my AI learning assistant. My goal is to ${goal}. Plan for ${days} with ${time} per day. Include ${practice}. Show one row per day with a goal, activity and time. Ask about missing details. List actions as suggestions, check what features you actually have and ask for explicit approval before taking any external action. Report actions as completed only when verified.`;
  }
}

function labPage(lab, legacy) {
  const index = data.labs.indexOf(lab);
  const next = data.labs[index + 1];
  const prev = data.labs[index - 1];
  const steps = lab.id === 'research-verification'
    ? '<p class="workflow">Question → Research → Source → Verify → Conclusion</p>' : '';
  const exercise = lab.exercise ? `<section class="panel"><h2>Check this citation</h2><blockquote>${escape(lab.exercise.citation)}</blockquote><p>${escape(lab.exercise.question)}</p>${disclosure('Reveal the answer', `<p>${escape(lab.exercise.answer)}</p>`)}</section>` : '';
  const optional = list(lab.practice) + (lab.extension ? `<div class="actions">${lab.extension.map(([file, label]) => download(file, label)).join('')}</div>` : '')
    + (lab.optionalTools ? `<div class="actions">${lab.optionalTools.map(([name, url]) => external(name, url)).join('')}</div>` : '')
    + (lab.optionalPrompt ? promptBlock(...lab.optionalPrompt, 'optional-prompt') : '');
  return `<div class="lab-back"><a class="back" href="#labs">All labs</a></div>${legacyNotice(legacy)}
    <div class="lab-intro"><p class="eyebrow">Lab ${labNumber(lab)} of ${data.labs.length}</p>
      <h1>${escape(lab.name)}</h1><p>${escape(lab.objective)}</p>
      <div class="lab-labels"><span class="tag ${lab.mode === 'Instructor Demo' ? 'demo' : 'hands-on'}">${escape(lab.mode)}</span>
      <span>${lab.minutes} min guided live</span></div>
    </div>
    <div class="lesson">
      <section class="panel start-panel">
        <h2>What you need</h2><p>${escape(lab.need)}</p>
        <div class="actions">${lab.tools.map(([name, url], i) => external('Open ' + name, url, i ? 'secondary' : 'primary')).join('')}</div>
        ${lab.materials.length ? `<h3>Materials</h3><div class="actions">${lab.materials.map(([file, label]) => download(file, label)).join('')}</div>` : ''}
      </section>
      <section class="plain-section"><h2>What you’ll learn</h2>${list(lab.objectives)}</section>
      <section class="panel"><h2>Follow the steps</h2>${steps}${list(lab.steps, true)}</section>
      ${lab.prompts.length ? `<section class="panel"><h2>Copy-ready prompts</h2>${lab.prompts.map(([title, text], i) => promptBlock(title, text, 'lab-prompt-' + i)).join('')}</section>` : ''}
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
      ${prev ? `<a class="btn secondary" href="${labHref(prev)}">Previous: Lab ${labNumber(prev)}</a>` : '<a class="btn secondary" href="#labs">All labs</a>'}
      ${next ? `<a class="btn" href="${labHref(next)}">Next: Lab ${labNumber(next)}</a>` : '<a class="btn" href="#labs">Back to lab progress</a>'}
    </nav>`;
}

function filters(id, items) {
  const categories = [...new Set(items.map(item => item.category))];
  return `<div class="filters"><label>Search <input id="${id}-search" type="search" placeholder="Search ${id}"></label>
    <label>Category <select id="${id}-category"><option value="">All categories</option>
      ${categories.map(name => `<option>${escape(name)}</option>`).join('')}</select></label></div>
    <p class="result-count muted" id="${id}-count" role="status"></p>
    <div id="${id}-results" class="results"></div>`;
}

function setupFilter(id, items, showCard) {
  const search = $('#' + id + '-search');
  const category = $('#' + id + '-category');
  const update = () => {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/);
    const matches = items.filter(item => {
      const text = Object.values(item).flat().join(' ').toLocaleLowerCase();
      return (!category.value || item.category === category.value) && terms.every(term => text.includes(term));
    });
    $('#' + id + '-count').textContent = `${matches.length} of ${items.length} ${id}`;
    $('#' + id + '-results').innerHTML = matches.length ? matches.map(showCard).join('') : '<p>No matches. Try another word or category.</p>';
  };
  search.addEventListener('input', update);
  category.addEventListener('change', update);
  update();
}

function toolCard(tool) {
  return `<article class="panel result-card"><p class="category">${escape(tool.category)}</p><h2>${escape(tool.name)}</h2>
    <p>${escape(tool.use)}</p><p class="arabic" lang="ar" dir="rtl">${escape(tool.use_ar)}</p>
    <p><strong>Try it.</strong> ${escape(tool.example)}</p>
    ${disclosure('Access and privacy', `<p>${escape(tool.access)}</p><p>${escape(tool.privacy)}</p>${tool.source ? `<p><a href="${escape(safeExternal(tool.source))}" target="_blank" rel="noopener noreferrer">Official access details <span class="sr-only">(opens in a new tab)</span></a></p>` : ''}`)}
    <div class="actions">${external('Open ' + tool.name, tool.url)}</div></article>`;
}

function promptsPage() {
  const guide = data['cheat-sheet'];
  return sectionTitle('Prompt Library', 'Choose a learning goal, copy a prompt and change the text in square brackets when you see it.') +
    disclosure('Five parts of a useful prompt', `<dl class="prompt-guide">${guide.map(([part, arabic, example]) => `<div><dt>${escape(part)} <span lang="ar" dir="rtl">${escape(arabic)}</span></dt><dd>${escape(example)}</dd></div>`).join('')}</dl>`) +
    filters('prompts', data.prompts);
}

function promptCard(item) {
  return `<article class="panel result-card"><p class="category">${escape(item.category)}</p><h2>${escape(item.title)}</h2>
    <p>${escape(item.when)}</p><p lang="ar" dir="rtl" class="arabic">${escape(item.use_ar)}</p>
    <pre class="prompt" id="${item.id}">${escape(item.prompt)}</pre>
    <button type="button" class="ghost" data-copy="${item.id}" aria-label="Copy prompt: ${escape(item.title)}">Copy prompt</button>
    <p><strong>What to expect.</strong> ${escape(item.result)}</p>
    ${disclosure('Customize this prompt', `<label for="${item.id}-edit">Editable prompt</label><textarea id="${item.id}-edit" rows="6">${escape(item.prompt)}</textarea><button type="button" class="ghost" data-copy="${item.id}-edit">Copy edited prompt</button>`)}</article>`;
}

function resourcesPage(legacy) {
  return sectionTitle('Learning Resources', 'Download the workbook or choose a next step after the session.') + legacyNotice(legacy) +
    `<section class="panel start-panel" id="starter-pack" tabindex="-1"><h2>Student Starter Pack</h2>
      <p>The PDF gives you a printable guide to all five labs. The ZIP adds the image dataset, worksheet and practice files.</p>
      <div class="actions">${download(pack + '.pdf', 'Download Starter Pack PDF')}${download(pack + '.zip', 'Download Starter Pack ZIP')}</div>
    </section>
    <section class="section"><h2>Learning roadmaps</h2>${data.roadmaps.map(track => disclosure(track.title, `<p>${escape(track.audience)}</p>${list(track.steps, true)}`)).join('')}</section>
    <section class="section"><h2>Optional practice</h2>
      ${disclosure('Create a learning visual', `<p>Use the AI study guide to sketch a one-page visual that explains training and prediction. Try Canva, Gamma or Napkin AI, or draw it yourself. Match each claim to a passage and credit the guide.</p>
        <div class="actions"><a class="btn secondary" href="#tools">Browse visual tools</a><a class="btn secondary" href="#prompts">Browse prompts</a>${download('materials/writing-sample.txt', 'Download a draft for editing')}</div>`, 'visual-practice')}
      ${disclosure('Teach back one idea', `<p>Choose one AI concept, explain it from memory in three sentences, and check one claim against the AI study guide. Note what you changed after checking.</p>${download('materials/ai-for-learning.txt', 'Download AI study guide (text)')}`, 'teach-back')}
    </section>
    <section class="section"><h2>Resource library</h2>${filters('resources', data.resources)}</section>`;
}

const resourceCard = item => `<article class="panel result-card"><p class="category">${escape(item.category)}</p><h3>${escape(item.name)}</h3>
  <p class="muted">${escape(item.provider)}</p><p>${escape(item.topic)}</p><div class="actions">${external('Open resource', item.url)}</div></article>`;

function resolveRoute() {
  const hash = location.hash.slice(1);
  const [page, id, extra] = (hash || 'labs').split('/');
  if (extra !== undefined) return {};
  if (page === 'challenge' && id === undefined) return { page: 'resources', anchor: 'teach-back', legacy: 'challenge' };
  if (page === 'lab' && Object.prototype.hasOwnProperty.call(legacyLabs, id)) {
    const [, target] = legacyLabs[id];
    return target === 'visual-practice' ? { page: 'resources', anchor: target, legacy: id } : { page, id: target, legacy: id };
  }
  if (page === 'resources' && ['starter-pack', 'visual-practice', 'teach-back'].includes(id)) return { page, anchor: id };
  if (page === 'lab' || id === undefined) return { page, id };
  return {};
}

function updateChecklist() {
  const fieldset = $('[data-lab-checks]');
  if (!fieldset) return;
  const lab = data.labs.find(item => item.id === fieldset.dataset.labChecks);
  $$('input', fieldset).forEach(input => { input.checked = progress[lab.id].includes(input.value); });
  $('#check-status').textContent = isDone(lab) ? 'Lab complete. Your progress is up to date.' : `${progress[lab.id].length} of ${lab.check.length} items checked`;
}

function render(focus = true) {
  const { page, id, anchor, legacy } = resolveRoute();
  const lab = data.labs.find(item => item.id === id);
  const activePage = page === 'lab' ? 'labs' : page;
  $$('.site-header nav a').forEach(link => {
    if (link.hash === '#' + activePage) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  switch (page) {
    case 'labs': main.innerHTML = home(); break;
    case 'lab': main.innerHTML = lab ? labPage(lab, legacy) : missing(); break;
    case 'tools':
      main.innerHTML = sectionTitle('AI Tools', 'Start with the tool named in your lab. Use the directory when you need another option.') + filters('tools', data.tools);
      setupFilter(page, data.tools, toolCard);
      break;
    case 'prompts':
      main.innerHTML = promptsPage();
      setupFilter(page, data.prompts, promptCard);
      break;
    case 'resources':
      main.innerHTML = resourcesPage(legacy);
      setupFilter(page, data.resources, resourceCard);
      break;
    default: main.innerHTML = missing();
  }
  const form = $('[data-builder]');
  if (form) {
    form.addEventListener('input', () => updateBuilder(form));
    updateBuilder(form);
  }
  updateChecklist();
  document.title = page === 'labs' ? 'AI Learning Hub | GET EdTech' : `${ $('h1', main).textContent } | GET EdTech`;
  if (!focus && !anchor) return;
  window.scrollTo(0, 0);
  if (anchor) {
    const target = document.getElementById(anchor);
    if (target.tagName === 'DETAILS') {
      target.open = true;
      $('summary', target).focus();
    } else {
      target.focus();
    }
  } else {
    main.focus({ preventScroll: true });
  }
}

function missing() {
  return '<h1>Page not found</h1><p><a href="#labs">Return to the practical labs</a></p>';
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

main.addEventListener('click', event => {
  const button = event.target.closest('[data-copy]');
  if (button) copyText(document.getElementById(button.dataset.copy), button);
});
main.addEventListener('change', event => {
  const fieldset = event.target.closest('[data-lab-checks]');
  if (!fieldset) return;
  const id = fieldset.dataset.labChecks;
  progress = normalizeProgress(read(progressKey, progress));
  const checked = new Set(progress[id]);
  if (event.target.checked) checked.add(event.target.value);
  else checked.delete(event.target.value);
  progress[id] = [...checked];
  save(progressKey, progress);
  updateChecklist();
});
window.addEventListener('storage', event => {
  if (event.key === storagePrefix + 'theme' || event.key === null) setTheme(read('theme', 'dark'));
  if (!data || (event.key !== storagePrefix + progressKey && event.key !== null)) return;
  progress = normalizeProgress(read(progressKey, null));
  if (resolveRoute().page === 'labs') {
    const count = completedCount();
    $('#progress-count').textContent = `${count} of ${data.labs.length} labs complete`;
    $('#course-progress').value = count;
    const first = data.labs.find(lab => !isDone(lab)) ?? data.labs[0];
    const start = $('.hero .actions .btn');
    start.href = labHref(first);
    start.textContent = count && count < data.labs.length ? 'Continue learning' : 'Start learning';
    $$('.lab-meta > :last-child').forEach((label, index) => {
      const lab = data.labs[index];
      label.textContent = `${lab.minutes} min${isDone(lab) ? ' · Complete' : ''}`;
    });
  } else {
    updateChecklist();
  }
});
window.addEventListener('hashchange', () => { if (data) render(); });

async function loadContent() {
  const entries = await Promise.all(contentFiles.map(async name => {
    const response = await fetch('content/' + name + '.json');
    if (!response.ok) throw new Error(name);
    return [name, await response.json()];
  }));
  data = Object.fromEntries(entries);
  progress = loadProgress();
  render(Boolean(location.hash));
}

loadContent().catch(() => {
  main.innerHTML = `<h1>The learning hub could not load</h1><p>Check your connection and reload. For local use, open the site through its HTTP server.</p>
    <p>${download(pack + '.pdf', 'Download Starter Pack PDF')}</p><button type="button" id="reload">Reload page</button>`;
  $('#reload').addEventListener('click', () => location.reload());
});
