/* ---------- Content ---------- */
const PROJECTS = [
  {o:['mwapata'], t:'AgriTrace Malawi', img:'agritrace', d:'Oct 2026 – Ongoing · MwAPATA Institute, with Renai Labs', i:'fa-boxes-packing', c:['web','ml'], b:'Pilot', live:1,
   p:'Digital traceability and food-safety monitoring for small produce warehouses, piloted in Bvumbwe, Thyolo.',
   tags:['Traceability','Food safety','Machine learning']},
  {o:['apa','luanar'], t:'MlimiEye', img:'mlimieye', d:'Sept 2025 – Ongoing · CARP-E Grant, ACE II AF-APA (Co-PI, Lead Developer)', i:'fa-seedling', c:['ai','ml','web'], b:'Pilot', live:1,
   p:'A mobile app that helps farmers identify groundnut diseases from a leaf photo, piloted with farmers and extension officers in Lilongwe and Kasungu.',
   tags:['Mobile app','Computer vision','Agriculture']},
  {o:['luanar'], t:'ChezaSphere: grounded research assistant', img:'chezasphere', d:'LUANAR · LLM + retrieval', i:'fa-book-open-reader', c:['ai','web'], b:'LLM',
   p:'A research assistant that answers from an indexed library of agricultural documents and cites its sources.',
   tags:['RAG','Django','Citations']},
  {t:'AI Agricultural Advisory Platform', d:'Mar 2025 – Ongoing', i:'fa-robot', c:['ai'], b:'LLM',
   p:'An AI advisory assistant that gives Malawian farmers localised, context-aware recommendations.',
   tags:['LLMs','RAG','Python']},
  {o:['luanar','ncst'], t:'Optimar AI', d:'Nov 2026 – Ongoing · LUANAR, supported by NCST (Co-ML Researcher)', i:'fa-industry', c:['ml','ai','research'], b:'Funded',
   p:'AI-driven recommender systems and deep learning to improve the efficiency of industrial operations.',
   tags:['Recommender systems','Deep learning','Python']},
  {o:['luanar'], t:'LUANAR G.I.S.T', img:'gist', d:'Grant Intelligence System Toolkit', i:'fa-bullseye', c:['ai','web'], b:'Prototype',
   p:'A grant intelligence toolkit that helps researchers find, prioritise and prepare funding applications.',
   tags:['Django','LLMs','Workflow']},
  {o:['luanar'], t:'Solar PV forecasting for Malawi', d:'MSc capstone · 2024 – 2027', i:'fa-solar-panel', c:['ml','research'], b:'MSc',
   p:'Predictive analytics for day-ahead solar power forecasting in Malawi, linked to electricity cost modelling.',
   tags:['Forecasting','Machine learning','QGIS']},
  {o:['nthawi'], t:'Nthawi Farms ERP', img:'nthawi-erp', d:'Farm operations system', i:'fa-tractor', c:['web'], b:'Prototype',
   p:"The farm's operations system, covering stock, sales and administration.",
   tags:['Django','ERP']},
  {o:['nthawi'], t:'Nthawi Farms website', img:'nthawi-web', d:'Online ordering', i:'fa-store', c:['web'], b:'Live', live:1,
   p:"The farm's website with online ordering for livestock, biochar, crops and seedlings.",
   tags:['Django','E-commerce','Responsive']},
  {o:['luanar'], t:'Amaranth value-chain study (FOODMA)', d:'Feb – Jul 2026 · LUANAR Bunda', i:'fa-wheat-awn', c:['research'], b:'Report',
   p:'Household survey and socioeconomic assessment of improved amaranth varieties across three districts.',
   tags:['Survey design','Econometrics','Stata','R']},
  {t:'Survey data systems', d:'CRIM II · ANARMAC honey · SMARTEX', i:'fa-database', c:['research'], b:'Delivered',
   p:'A 200+ question KoboToolbox instrument for a 400-household UNDP baseline, honey value-chain data with Power BI dashboards, and a 24-enumerator field operation with built-in validation logic.',
   tags:['KoboToolbox','Power BI','Stata','Field QA']}
];

const STACK = [
  ['fa-brain','AI & LLMs',['LLMs','RAG','Fine-tuning','FAISS','Embeddings','Prompt engineering','LLaMA']],
  ['fa-chart-line','Machine learning',['Python','Scikit-learn','TensorFlow','Random Forest','LSTM','CNN','Pandas','NumPy']],
  ['fa-code','Web & apps',['Django','Android','HTML / CSS / JS','Docker','Celery','SQL']],
  ['fa-chart-column','Statistics & econometrics',['R (advanced)','Stata (advanced)','SPSS','Excel (advanced)','ggplot2']],
  ['fa-clipboard-list','Data collection',['KoboToolbox','ODK','Survey Solutions','CAPI design','Data QA']],
  ['fa-map','Dashboards & GIS',['Power BI','Looker Studio','QGIS','ArcGIS','SharePoint','Power Automate','Airtable']]
];

const EXP = [
  ['Starting January 2027','Early Career Researcher','African Centre of Excellence in Agricultural Policy Analysis (ACE II APA), LUANAR',['Joining the APA team at LUANAR as an Early Career Researcher, building on the CARP-E groundnut disease prediction work'],'soon'],
  ['Starting January 2027','Lead IT and Marketing Specialist','Nthawi Farms, Malawi',['Leading the farm\'s IT systems (website, online ordering and ERP) and its marketing and brand'],'soon'],
  ['Feb 2026 – Jul 2026','Research Associate, Amaranth Socioeconomic Study (FOODMA)','Directorate of Research and Outreach, LUANAR Bunda College',['Programmed household survey instruments in Survey Solutions with validation and skip logic','Leading role in the socioeconomic technical report and the co-authored working paper on adoption and market dynamics']],
  ['Oct 2024 – Aug 2026','Internship','Directorate of Research and Outreach (DRO), LUANAR, Lilongwe',['Designed and maintained research databases on SharePoint','Automated approval workflows with Power Automate, cutting processing time for research outputs','Produced visualisations and reports for senior leadership and external stakeholders']],
  ['Jan 2024 – Feb 2024','Monitoring and Evaluation Intern','Ministry of Agriculture, Lilongwe',['Collected, calculated and visualised monthly farmgate prices for national market monitoring']],
  ['Jun 2023 – Aug 2023','Research Intern, Policy Analysis','National Planning Commission, Lilongwe',['Econometric analysis of national economic policies in Stata','Contributed to data-driven policy briefs for senior government officials']]
];

const CONSULT = [
  ['Sep 2025 – Jan 2026','Data Management and Analysis Associate','ANARMAC · Honey Value Chain Study · six districts','KoboToolbox questionnaires, Stata analysis, and Power BI dashboards of national honey production estimates.'],
  ['Sep 2025','Data Management Consultant, CRIM II','UNDP Malawi, through LUANAR · Mzimba and Kasungu','200+ question KoboToolbox instrument for a 400-household baseline, delivered analysis-ready on time and within budget.'],
  ['Jun 2024 – Sep 2024','Data Manager and Field Supervisor, SMARTEX','LUANAR / NORHED','Supervised 24 enumerators, built validation logic that cut post-survey cleaning, trained staff on mobile data entry.']
];

/* ---------- Render ---------- */
const ORG = {luanar:'LUANAR', apa:'ACE II APA, LUANAR', ncst:'NCST Malawi', nthawi:'Nthawi Farms', mwapata:'MwAPATA Institute'};
const orgLogo = k => `<span class="org" title="${ORG[k]}"><img src="images/logos/${k}-hd.png" alt="${ORG[k]} logo" loading="lazy"></span>`;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

$('#projectsGrid').innerHTML = PROJECTS.map(p => `
  <article class="project reveal" data-cat="${p.c.join(' ')}">
    <div class="p-top"><div class="icon"><i class="fas ${p.i}"></i></div><div class="orgs">${(p.o || []).map(orgLogo).join('')}</div><span class="badge ${p.live ? 'live' : ''}">${p.b}</span></div>
    <h3>${p.t}</h3><div class="meta">${p.d}</div><p>${p.p}</p>
    <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    ${p.img ? `<button class="shot-link" type="button" data-src="images/projects/${p.img}.jpg" data-title="${p.t}"><i class="far fa-image"></i> View screenshot</button>` : ''}
  </article>`).join('');

// brand logo (local SVG) or a Font Awesome fallback for each tool
const ICON = {
  'Python':'python','Scikit-learn':'scikitlearn','TensorFlow':'tensorflow','Pandas':'pandas','NumPy':'numpy',
  'Django':'django','Android':'android','HTML / CSS / JS':'html5','Docker':'docker','Celery':'celery','SQL':'postgresql',
  'R (advanced)':'r','ggplot2':'r','Looker Studio':'looker','QGIS':'qgis','ArcGIS':'arcgis','Airtable':'airtable','LLaMA':'meta'
};
const FA = {
  'LLMs':'fa-brain','RAG':'fa-magnifying-glass','Fine-tuning':'fa-sliders','FAISS':'fa-database','Embeddings':'fa-diagram-project',
  'Prompt engineering':'fa-terminal','Random Forest':'fa-tree','LSTM':'fa-wave-square','CNN':'fa-eye',
  'Stata (advanced)':'fa-chart-simple','SPSS':'fa-chart-pie','Excel (advanced)':'fa-table','KoboToolbox':'fa-clipboard-check',
  'ODK':'fa-mobile-screen','Survey Solutions':'fa-list-check','CAPI design':'fa-tablet-screen-button','Data QA':'fa-shield-halved',
  'Power BI':'fa-chart-column','SharePoint':'fa-share-nodes','Power Automate':'fa-bolt'
};
const pill = x => `<span class="pill">${ICON[x] ? `<img src="images/icons/${ICON[x]}.svg" alt="" width="16" height="16" loading="lazy">` : FA[x] ? `<i class="fas ${FA[x]}"></i>` : ''}${x}</span>`;
$('#stackGrid').innerHTML = STACK.map(s => `
  <div class="stack-card reveal"><h3><i class="fas ${s[0]}"></i>${s[1]}</h3>
  <div class="pills">${s[2].map(pill).join('')}</div></div>`).join('');

$('#timeline').innerHTML = EXP.map(e => `
  <div class="t-item reveal ${e[4] || ''}"><div class="t-body"><div class="meta">${e[0]}${e[4] ? ' <span class="badge live">Upcoming</span>' : ''}</div><h3>${e[1]}</h3><h4>${e[2]}</h4>
  <ul>${e[3].map(x => `<li>${x}</li>`).join('')}</ul></div></div>`).join('');

$('#consult').innerHTML = CONSULT.map(c => `
  <div class="card reveal"><div class="meta">${c[0]}</div><h3>${c[1]}</h3><p class="meta" style="color:var(--muted)">${c[2]}</p><p>${c[3]}</p></div>`).join('');

$('#year').textContent = new Date().getFullYear();

/* ---------- Partner logos marquee: duplicate the row for a seamless loop ---------- */
(function () { const t = $('#marquee'); if (t) t.innerHTML += t.innerHTML; t.innerHTML += t.innerHTML; })();

/* ---------- Animated avatar: swap in after the page has loaded so it never slows first paint ---------- */
addEventListener('load', () => {
  const a = $('.avatar-anim');
  if (a && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const pre = new Image(); pre.onload = () => { a.src = a.dataset.anim; }; pre.src = a.dataset.anim;
  }
});

/* ---------- Avatar flies from the hero into the nav corner as you scroll ---------- */
(() => {
  const hero = $('.avatar-anim'), mark = $('.logo-mark'), logo = $('.nav-logo');
  if (!hero || !mark) return;
  const fly = document.createElement('img');
  fly.className = 'avatar-fly'; fly.alt = ''; fly.src = hero.src;
  fly.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(fly);
  new MutationObserver(() => { fly.src = hero.src; }).observe(hero, { attributes: true, attributeFilter: ['src'] });
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  let start = 0, ticking = false;
  const measure = () => {           // where the flight begins, in viewport px of the hero's top
    const top = hero.getBoundingClientRect().top + scrollY;
    start = Math.min(top, innerHeight * .55);
  };
  const update = () => {
    ticking = false;
    const r = hero.getBoundingClientRect(), t = mark.getBoundingClientRect();
    const end = t.top - r.height * .35;             // done when the hero is mostly under the nav
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
    if (p <= 0) { fly.style.visibility = 'hidden'; hero.style.visibility = ''; logo.classList.remove('has-avatar'); fly.classList.remove('docked'); return; }
    const e = ease(p), size = t.width + 2, tx = t.left + (t.width - size) / 2, ty = t.top + (t.height - size) / 2;
    const w = r.width + (size - r.width) * e, x = r.left + (tx - r.left) * e, y = r.top + (ty - r.top) * e;
    fly.style.width = fly.style.height = w + 'px';
    fly.style.transform = `translate(${x}px,${y}px)`;
    fly.style.visibility = 'visible'; hero.style.visibility = 'hidden';
    logo.classList.toggle('has-avatar', p > .85);
    fly.classList.toggle('docked', p >= 1);
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', () => { measure(); req(); });
  addEventListener('load', () => { measure(); req(); });
  measure(); update();
})();

/* ---------- Nav ---------- */
const navbar = $('#navbar'), hamburger = $('#hamburger'), navMenu = $('#navMenu'), progress = $('#progress');
hamburger.addEventListener('click', () => {
  const open = navMenu.classList.toggle('active');
  hamburger.classList.toggle('active', open);
  hamburger.setAttribute('aria-expanded', open);
});
$$('.nav-menu a').forEach(a => a.addEventListener('click', () => { navMenu.classList.remove('active'); hamburger.classList.remove('active'); }));
const sections = $$('section[id]');
addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', scrollY > 30);
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (scrollY / h * 100) + '%';
  let cur = '';
  sections.forEach(s => { if (scrollY >= s.offsetTop - 120) cur = s.id; });
  $$('.nav-menu a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}, {passive: true});

/* ---------- Reveal + counters ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
  $$('[data-count]', e.target).forEach(countUp);
}), {threshold: .12});
function observeAll() { $$('.reveal').forEach(el => { el.style.transitionDelay = (Math.min($$('.reveal', el.parentElement).indexOf(el), 6) * 70) + 'ms'; io.observe(el); }); }
observeAll();
function countUp(el) {
  const target = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
  (function tick(t) {
    const k = Math.min((t - t0) / 1400, 1), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
    el.textContent = v + suf; if (k < 1) requestAnimationFrame(tick);
  })(t0);
}

/* ---------- Project filter ---------- */
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('.filter'); if (!b) return;
  $$('.filter').forEach(x => x.classList.toggle('active', x === b));
  $$('.project').forEach(p => {
    const show = b.dataset.f === 'all' || p.dataset.cat.split(' ').includes(b.dataset.f);
    p.classList.toggle('hide', !show);
    if (show) { p.classList.remove('in'); requestAnimationFrame(() => p.classList.add('in')); }
  });
});

/* ---------- Screenshot lightbox ---------- */
(function () {
  const box = document.createElement('div');
  box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button class="lb-close" aria-label="Close"><i class="fas fa-xmark"></i></button><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(box);
  const img = $('img', box), cap = $('figcaption', box);
  const close = () => { box.classList.remove('open'); document.body.style.overflow = ''; };
  $('#projectsGrid').addEventListener('click', e => {
    const b = e.target.closest('.shot-link'); if (!b) return;
    img.src = b.dataset.src; img.alt = 'Screenshot of ' + b.dataset.title; cap.textContent = b.dataset.title;
    box.classList.add('open'); document.body.style.overflow = 'hidden'; $('.lb-close', box).focus();
  });
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('.lb-close')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

/* ---------- Project card spotlight + tilt (desktop only) ---------- */
if (matchMedia('(hover:hover)').matches) {
  $('#projectsGrid').addEventListener('pointermove', e => {
    const c = e.target.closest('.project'); if (!c) return;
    const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
    c.style.transform = `perspective(900px) rotateY(${(x / r.width - .5) * 6}deg) rotateX(${(.5 - y / r.height) * 6}deg) translateY(-4px)`;
  });
  $('#projectsGrid').addEventListener('pointerout', e => { const c = e.target.closest('.project'); if (c) c.style.transform = ''; });
}

/* ---------- Typed roles ---------- */
const roles = ['Data Scientist', 'LLM & AI application builder', 'Agricultural Economist', 'Machine-learning researcher', 'Building for Malawian farmers'];
(function typer() {
  const el = $('#typed'); let r = 0, i = 0, del = false;
  (function step() {
    const w = roles[r];
    el.textContent = '> ' + w.slice(0, i);
    if (!del && i === w.length) { del = true; return setTimeout(step, 1600); }
    if (del && i === 0) { del = false; r = (r + 1) % roles.length; }
    i += del ? -1 : 1;
    setTimeout(step, del ? 28 : 65);
  })();
})();

/* ---------- Terminal: animated code ---------- */
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// single pass so later rules never touch markup inserted by earlier ones
const hl = s => s.replace(/(#.*)|("[^"]*"?)|\b(def|return|import|from|for|in|class|await|async)\b|\b(\d+\.?\d*)\b|([\s\S])/g,
  (m, c, str, k, n, o) => c ? `<span class="tk-c">${esc(c)}</span>` : str ? `<span class="tk-s">${esc(str)}</span>`
    : k ? `<span class="tk-k">${k}</span>` : n ? `<span class="tk-n">${n}</span>` : esc(o));
const SNIPPETS = [
  ['rag_pipeline.py', `# grounded advice for farmers
def answer(question):
    vec = embed(question)
    docs = index.search(vec, k=5)
    prompt = build_prompt(question, docs)
    reply = llm(prompt)
    return cite(reply, docs)`, ['embed', 'retrieve', 'augment', 'generate', 'cite', 'answer']],
  ['leaf_classifier.py', `# groundnut leaf disease CNN
base = pretrained_cnn()
model = Sequential([base, Dense(5)])
model.fit(leaf_images, labels,
          epochs=30, validation_split=0.2)
model.export("classifier")`, ['leaf', 'conv', 'pool', 'dense', 'rust', '0.96']],
  ['solar_lstm.py', `# day-ahead solar PV forecast
x = window(irradiance, temp, hours=24)
net = LSTM(64) >> Dense(1)
for epoch in range(100):
    loss = mse(net(x), pv_output)
    loss.backward()`, ['irradiance', 'LSTM', 'cell', 'forecast', 'kWh', 'MAE']]
];
(function code() {
  const el = $('#code'), title = $('#termTitle'), tokens = $('#tokens');
  let s = 0, i = 0;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function next() { s = (s + 1) % SNIPPETS.length; i = 0; title.textContent = SNIPPETS[s][0]; tokens.innerHTML = ''; run(); }
  function run() {
    const text = SNIPPETS[s][1];
    if (i <= text.length) {
      el.innerHTML = hl(text.slice(0, i));
      if (i % 18 === 0) addToken();
      i += reduce ? text.length : 1;
      setTimeout(run, text[i - 2] === '\n' ? 140 : 24);
    } else setTimeout(next, 2600);
  }
  function addToken() {
    const w = SNIPPETS[s][2], b = document.createElement('b');
    b.textContent = w[Math.floor(Math.random() * w.length)];
    tokens.appendChild(b);
    while (tokens.scrollWidth > tokens.clientWidth + 2 && tokens.firstChild) tokens.removeChild(tokens.firstChild);
  }
  run();
})();

/* ---------- Mini neural net in terminal ---------- */
(function miniNet() {
  const cv = $('#net'), ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height, layers = [4, 6, 6, 3];
  const nodes = layers.map((n, li) => Array.from({length: n}, (_, k) => ({x: 50 + li * (W - 100) / (layers.length - 1), y: (k + 1) * H / (n + 1)})));
  const pulses = [];
  let t = 0;
  function spawn() {
    const path = [Math.floor(Math.random() * layers[0])];
    for (let l = 1; l < layers.length; l++) path.push(Math.floor(Math.random() * layers[l]));
    pulses.push({path, p: 0});
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (let l = 0; l < nodes.length - 1; l++) for (const a of nodes[l]) for (const b of nodes[l + 1]) {
      ctx.strokeStyle = 'rgba(56,211,255,.12)'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    const lit = nodes.map(l => l.map(() => 0));
    for (const pu of pulses) {
      const seg = Math.min(Math.floor(pu.p), layers.length - 2), f = pu.p - seg;
      const a = nodes[seg][pu.path[seg]], b = nodes[seg + 1][pu.path[seg + 1]];
      ctx.strokeStyle = 'rgba(0,224,138,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f); ctx.stroke(); ctx.lineWidth = 1;
      lit[seg][pu.path[seg]] = 1; if (f > .9) lit[seg + 1][pu.path[seg + 1]] = 1;
      pu.p += .035;
    }
    for (let i = pulses.length - 1; i >= 0; i--) if (pulses[i].p >= layers.length - 1) pulses.splice(i, 1);
    nodes.forEach((l, li) => l.forEach((n, ni) => {
      const on = lit[li][ni];
      ctx.beginPath(); ctx.arc(n.x, n.y, on ? 7 : 5, 0, 7);
      ctx.fillStyle = on ? '#00e08a' : '#0b2433'; ctx.shadowColor = '#00e08a'; ctx.shadowBlur = on ? 16 : 0; ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = on ? '#5dffb4' : '#2f8cff'; ctx.stroke();
    }));
    if (++t % 18 === 0) spawn();
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------- Full-page background: neurons that react to the cursor ---------- */
(function bg() {
  const cv = $('#bg'), ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W, H, dpr, pts = [], mouse = {x: -999, y: -999}, tick = 0, signals = [];
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
    const n = Math.min(Math.floor(innerWidth * innerHeight / 14000), 110);
    pts = Array.from({length: n}, () => ({x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35 * dpr, vy: (Math.random() - .5) * .35 * dpr, r: (Math.random() * 1.6 + 1) * dpr, b: Math.random() < .35}));
  }
  resize(); addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; }, {passive: true});
  addEventListener('pointerleave', () => mouse.x = mouse.y = -999);
  const LINK = () => 140 * dpr;
  function frame() {
    ctx.clearRect(0, 0, W, H);
    const L = LINK();
    for (const p of pts) {
      if (!reduce) { p.x += p.vx; p.y += p.vy; }
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120 * dpr) { p.x += dx / d * 1.4; p.y += dy / d * 1.4; }
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < L) {
          const al = (1 - d / L) * .35;
          ctx.strokeStyle = (a.b && b.b) ? `rgba(47,140,255,${al})` : `rgba(0,224,138,${al})`;
          ctx.lineWidth = dpr * .8; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 180 * dpr) { ctx.strokeStyle = `rgba(93,255,180,${(1 - md / (180 * dpr)) * .5})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
    }
    // travelling signals along links
    if (!reduce && ++tick % 40 === 0 && pts.length > 2) {
      const a = pts[Math.floor(Math.random() * pts.length)];
      let best = null, bd = L;
      for (const b of pts) { const d = Math.hypot(a.x - b.x, a.y - b.y); if (b !== a && d < bd) { bd = d; best = b; } }
      if (best) signals.push({a, b: best, f: 0});
    }
    signals = signals.filter(s => s.f < 1);
    for (const s of signals) {
      s.f += .03;
      ctx.fillStyle = '#5dffb4'; ctx.shadowColor = '#00e08a'; ctx.shadowBlur = 12 * dpr;
      ctx.beginPath(); ctx.arc(s.a.x + (s.b.x - s.a.x) * s.f, s.a.y + (s.b.y - s.a.y) * s.f, 2.4 * dpr, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    }
    for (const p of pts) { ctx.fillStyle = p.b ? 'rgba(47,140,255,.9)' : 'rgba(0,224,138,.9)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
    requestAnimationFrame(frame);
  }
  frame();
})();
