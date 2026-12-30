/* ============================================================
   Aniket Lanke Portfolio — Data & Interactivity
   ============================================================ */

const PROJECTS = [
  {
    id: 'supply-chain-dashboard',
    title: 'Supply Chain & Operations Control Tower',
    category: 'bi',
    categoryLabel: 'BI & Dashboards',
    featured: true,
    metric: '4-Page Power BI',
    shortDesc:
      'Executive 4-page Power BI dashboard (PBIP/PBIR/TMDL) tracking global sales, delivery SLAs, profitability, and fraud risk across the DataCo Supply Chain star schema.',
    highlights: [
      'Modeled the DataCo SMART Supply Chain schema (53 columns) into a clean Star Schema using Power Query (M) with Windows-1252 encoding fixes and PII removal.',
      'Authored 35+ DAX measures in organized display folders (Sales, SLA Delivery, Risk, Time Intelligence, and dynamic Red/Amber/Green conditional formatting).',
      'Designed a custom Light Corporate theme JSON, pixel-exact 1280x720 card background frames, synced slicers, clickable sidebar navigation, and an offline HTML prototype.'
    ],
    tags: ['Power BI', 'DAX', 'Power Query', 'Star Schema', 'PBIP / TMDL', 'HTML / CSS / JS'],
    github: 'https://github.com/Aniket-Lanke/supply-chain-powerbi-dashboard'
  },
  {
    id: 'sales-dashboard',
    title: 'Sales Performance Analytics Dashboard',
    category: 'bi',
    categoryLabel: 'BI & Dashboards',
    featured: true,
    metric: '50k+ Records',
    shortDesc:
      'End-to-end enterprise sales analytics pipeline cleaning 50k+ raw records with Pandas, Power Query, MySQL window functions, and interactive Power BI / Plotly.js dashboards.',
    highlights: [
      'Built an end-to-end sales analytics pipeline: cleaned and transformed 50k+ raw records using Python (Pandas) and Power Query.',
      'Designed a normalized MySQL schema and executed SQL queries (joins, window functions) to compute revenue and customer segmentation metrics.',
      'Developed an interactive Power BI dashboard with DAX measures (plus a Flask + Plotly.js web dashboard on GitHub) visualizing sales trends, top products, and YoY growth.'
    ],
    tags: ['Python', 'SQL (MySQL)', 'Power BI', 'DAX', 'Excel', 'Pandas', 'Flask', 'Plotly.js'],
    github: 'https://github.com/Aniket-Lanke/sales-performance-analytics-dashboard'
  },
  {
    id: 'customer-churn',
    title: 'Customer Churn Analysis & Prediction',
    category: 'ml',
    categoryLabel: 'ML & AI',
    featured: true,
    metric: '7k+ Records',
    shortDesc:
      'Telecom churn ML pipeline training Logistic Regression & Random Forest classifiers evaluated on precision/recall, paired with Flask/Plotly and Power BI DAX retention dashboards.',
    highlights: [
      'Analyzed 7k+ telecom records using Python to clean data, handle missing values, and engineer tenure/behavioral feature variables.',
      'Trained Scikit-learn classification models (Logistic Regression, Random Forest) to predict churn risk with strong precision/recall balance.',
      'Built interactive Power BI (DAX) and Flask/Plotly dashboards highlighting segment churn rates and high-risk revenue drivers.'
    ],
    tags: ['Python', 'Scikit-learn', 'SQL', 'Power BI', 'DAX', 'Flask', 'Plotly'],
    github: 'https://github.com/Aniket-Lanke/Customer-Churn-Prediction-System',
    secondaryLink: {
      label: 'Analysis Repo',
      url: 'https://github.com/Aniket-Lanke/Customer_Churn_Analysis'
    }
  },
  {
    id: 'hr-attrition',
    title: 'HR Attrition & Workforce Analytics',
    category: 'bi',
    categoryLabel: 'BI & Dashboards',
    featured: true,
    metric: 'What-If Model',
    shortDesc:
      'Workforce retention analytics combining MySQL window functions, Python analysis, Excel Pivot Tables with What-If simulations, and Power BI dashboards.',
    highlights: [
      'Processed employee datasets using MySQL window functions and Python to uncover attrition trends and department headcount shifts.',
      'Developed pivot tables and What-If Analysis models in Excel to simulate salary and job satisfaction impacts on employee retention.',
      'Delivered executive-ready Power BI visuals tracking turnover KPIs across roles, tenure bands, and departments.'
    ],
    tags: ['Excel', 'What-If Analysis', 'MySQL', 'Python', 'Power BI'],
    github: null
  },
  {
    id: 'zomato-delivery',
    title: 'Zomato Delivery & Revenue Intelligence',
    category: 'bi',
    categoryLabel: 'BI & Dashboards',
    featured: false,
    metric: '106 Live Restaurants',
    shortDesc:
      'Commercial food delivery analytics solution built on live Zomato data across Bengaluru, Mumbai, and Delhi NCR with Excel pivot modeling and Power BI star schema.',
    highlights: [
      'Scraped 106 verified Zomato restaurant listings across 12 major metro hubs using BeautifulSoup and Next.js hydration parsing.',
      'Captured delivery ratings, cost for two in INR, live discount offers, and promised delivery windows.',
      'Built an Excel Pivot financial model and Power BI Star Schema dashboard powered by custom DAX KPIs.'
    ],
    tags: ['Python', 'BeautifulSoup', 'Excel Pivot Model', 'Power BI', 'Star Schema', 'DAX'],
    github: 'https://github.com/Aniket-Lanke/Zomato-Delivery-Analysis-Dashboard'
  },
  {
    id: 'product-scraper',
    title: 'E-Commerce Product Scraper & Price Analysis',
    category: 'sql',
    categoryLabel: 'SQL & ETL',
    featured: false,
    metric: 'Automated ETL',
    shortDesc:
      'Production-style Python scraping and EDA pipeline extracting paginated catalog data, cleaning with Pandas, exporting styled Excel workbooks, and plotting insights.',
    highlights: [
      'Extracted multi-page product catalog data using Requests and BeautifulSoup4 from an authorized scraping sandbox.',
      'Cleaned, normalized, and validated records with Pandas before exporting to CSV and styled OpenPyXL Excel spreadsheets.',
      'Generated descriptive statistics and high-resolution price distribution charts with Matplotlib.'
    ],
    tags: ['Python', 'BeautifulSoup4', 'Pandas', 'OpenPyXL', 'Matplotlib'],
    github: 'https://github.com/Aniket-Lanke/product-data-scraper'
  },
  {
    id: 'retail-sales-sql',
    title: 'Retail Sales Analysis (SQL Project)',
    category: 'sql',
    categoryLabel: 'SQL & ETL',
    featured: false,
    metric: 'Relational EDA',
    shortDesc:
      'Structured SQL database project (p1_retail_db) demonstrating data cleaning, schema setup, exploratory analysis, and business-driven SQL querying.',
    highlights: [
      'Created and populated the p1_retail_db database to model retail transaction records.',
      'Performed SQL data cleaning to detect and handle null or invalid entries prior to analysis.',
      'Answered key business questions covering revenue trends, peak periods, and customer behavior.'
    ],
    tags: ['SQL', 'MySQL', 'Data Cleaning', 'EDA'],
    github: 'https://github.com/Aniket-Lanke/Retail-Sales'
  },
  {
    id: 'virtual-brain',
    title: 'Virtual Brain Inference (VBI)',
    category: 'ml',
    categoryLabel: 'ML & AI',
    featured: false,
    metric: 'Flask + 3D WebGL',
    shortDesc:
      'Flask-based computational neuroscience platform integrating deep learning disorder detection, interactive 3D WebGL brain visualization, and neural mass simulations.',
    highlights: [
      'Implemented multi-class brain disease classification workflows using deep learning in Python.',
      'Integrated interactive 3D WebGL rendering for brain structures, blood vessels, and connectivity inspection.',
      'Supported neural mass model simulations with Bayesian inference and structural/functional connectome analysis.'
    ],
    tags: ['Python', 'Flask', 'Deep Learning', 'WebGL 3D', 'Bayesian Inference'],
    github: 'https://github.com/Aniket-Lanke/Virtual-Brain-Inference'
  }
];

/* ---------- DOM Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

/* ---------- Theme Toggle ---------- */
const rootEl = document.documentElement;
const savedTheme = localStorage.getItem('aniket-portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  rootEl.setAttribute('data-theme', savedTheme);
}

$('#themeToggle')?.addEventListener('click', () => {
  const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  rootEl.setAttribute('data-theme', next);
  localStorage.setItem('aniket-portfolio-theme', next);
  drawRadarChart();
});

/* ---------- Header Scroll & Active Nav ---------- */
const header = $('#header');
window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 18);
});

const sections = $$('main section[id]');
const navAnchors = $$('.nav-links a');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);
sections.forEach((s) => sectionObserver.observe(s));

/* ---------- Mobile Menu ---------- */
const menuToggle = $('#menuToggle');
const navLinks = $('#navLinks');
menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navAnchors.forEach((a) =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  })
);

/* ---------- Render Projects ---------- */
function renderProjects() {
  const grid = $('#projectsGrid');
  if (!grid) return;
  grid.innerHTML = PROJECTS.map((p) => {
    const shownTags = p.tags.slice(0, 4);
    const extraCount = p.tags.length - shownTags.length;
    return `
      <article class="glass-card project-card reveal visible" data-project-cat="${p.category}" data-project-id="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.title}">
        <div class="project-top">
          <div class="project-badges">
            ${p.featured ? '<span class="feat-badge">Featured</span>' : ''}
            <span class="mono-badge">${p.categoryLabel}</span>
          </div>
          <span class="project-metric">${p.metric}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.shortDesc}</p>
        <div class="tag-row">
          ${shownTags.map((t) => `<span class="tag">${t}</span>`).join('')}
          ${extraCount > 0 ? `<span class="tag">+${extraCount}</span>` : ''}
        </div>
        <div class="project-foot">
          <span>View Details →</span>
          ${
            p.github
              ? `<a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-gh-link" onclick="event.stopPropagation()">GitHub ↗</a>`
              : `<span class="project-gh-link">Resume Project</span>`
          }
        </div>
      </article>
    `;
  }).join('');

  $$('.project-card', grid).forEach((card) => {
    const open = () => openProjectModal(card.dataset.projectId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

/* ---------- Project Modal ---------- */
const projectModal = $('#projectModal');
function openProjectModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p || !projectModal) return;

  $('#modalCategory').textContent = p.categoryLabel;
  $('#modalMetric').textContent = p.metric;
  $('#modalTitle').textContent = p.title;
  $('#modalSummary').textContent = p.shortDesc;
  $('#modalHighlights').innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
  $('#modalTags').innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join('');

  const actions = [];
  if (p.github) {
    actions.push(`<a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View on GitHub ↗</a>`);
  }
  if (p.secondaryLink) {
    actions.push(`<a href="${p.secondaryLink.url}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${p.secondaryLink.label} ↗</a>`);
  }
  actions.push(`<button type="button" class="btn btn-outline" id="modalCloseBtnInline">Close</button>`);
  $('#modalActions').innerHTML = actions.join('');
  $('#modalCloseBtnInline')?.addEventListener('click', closeModals);

  projectModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

/* ---------- Resume Modal ---------- */
const resumeModal = $('#resumeModal');
$('#openResumeBtn')?.addEventListener('click', () => {
  resumeModal.hidden = false;
  document.body.style.overflow = 'hidden';
});
$('#printResumeBtn')?.addEventListener('click', () => window.print());

function closeModals() {
  if (projectModal) projectModal.hidden = true;
  if (resumeModal) resumeModal.hidden = true;
  document.body.style.overflow = '';
}

$('#closeProjectModal')?.addEventListener('click', closeModals);
$('#closeResumeModal')?.addEventListener('click', closeModals);
[projectModal, resumeModal].forEach((m) =>
  m?.addEventListener('click', (e) => {
    if (e.target === m) closeModals();
  })
);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModals();
});

/* ---------- Skill & Project Filters ---------- */
$$('#skillTabs .filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.skillFilter;
    $$('#skillTabs .filter-tab').forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    $$('#skillsGrid .skill-card').forEach((card) => {
      const show = filter === 'all' || card.dataset.skillCat === filter;
      card.classList.toggle('hidden-card', !show);
    });
  });
});

$$('#projectTabs .filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.projectFilter;
    $$('#projectTabs .filter-tab').forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    $$('#projectsGrid .project-card').forEach((card) => {
      const show = filter === 'all' || card.dataset.projectCat === filter;
      card.classList.toggle('hidden-card', !show);
    });
  });
});

/* ---------- SVG Radar Chart ---------- */
function drawRadarChart() {
  const svg = $('#radarChart');
  if (!svg) return;

  const isLight = rootEl.getAttribute('data-theme') === 'light';
  const gridColor = isLight ? 'rgba(15,23,42,0.16)' : 'rgba(148,163,184,0.22)';
  const labelColor = isLight ? '#334155' : '#cbd5e1';
  const accent = isLight ? '#0d9488' : '#14b8a6';
  const accent2 = isLight ? '#4f46e5' : '#6366f1';

  const metrics = [
    { label: 'SQL', val: 0.9 },
    { label: 'Power BI', val: 0.88 },
    { label: 'Python', val: 0.85 },
    { label: 'Excel/ETL', val: 0.86 },
    { label: 'ML', val: 0.78 },
    { label: 'CS Core', val: 0.84 }
  ];

  const cx = 160;
  const cy = 152;
  const maxR = 96;
  const levels = 4;
  const n = metrics.length;
  const angle = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;

  let out = `
    <defs>
      <linearGradient id="radarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="${accent2}" stop-opacity="0.32"/>
      </linearGradient>
    </defs>
  `;

  // Concentric polygons
  for (let l = 1; l <= levels; l++) {
    const r = (maxR * l) / levels;
    const pts = metrics
      .map((_, i) => `${(cx + r * Math.cos(angle(i))).toFixed(1)},${(cy + r * Math.sin(angle(i))).toFixed(1)}`)
      .join(' ');
    out += `<polygon points="${pts}" fill="none" stroke="${gridColor}" stroke-width="1"/>`;
  }

  // Axis lines & labels
  metrics.forEach((m, i) => {
    const a = angle(i);
    const x2 = cx + maxR * Math.cos(a);
    const y2 = cy + maxR * Math.sin(a);
    const lx = cx + (maxR + 26) * Math.cos(a);
    const ly = cy + (maxR + 20) * Math.sin(a);
    out += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${gridColor}" stroke-width="1"/>`;
    out += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" fill="${labelColor}" font-size="11.5" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${m.label}</text>`;
  });

  // Data polygon
  const dataPts = metrics
    .map((m, i) => {
      const r = maxR * m.val;
      return `${(cx + r * Math.cos(angle(i))).toFixed(1)},${(cy + r * Math.sin(angle(i))).toFixed(1)}`;
    })
    .join(' ');
  out += `<polygon points="${dataPts}" fill="url(#radarGrad)" stroke="${accent}" stroke-width="2.2" stroke-linejoin="round"/>`;

  // Vertices
  metrics.forEach((m, i) => {
    const r = maxR * m.val;
    const px = cx + r * Math.cos(angle(i));
    const py = cy + r * Math.sin(angle(i));
    out += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="${accent}" stroke="${isLight ? '#fff' : '#0f172a'}" stroke-width="1.8"/>`;
  });

  svg.innerHTML = out;
}

/* ---------- Scroll Reveal & Meter Animations ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        $$('.meter-fill', entry.target).forEach((bar) => {
          bar.style.width = bar.dataset.width;
        });
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

/* ---------- KPI Count-Up ---------- */
let kpiDone = false;
const kpiStrip = $('.kpi-strip');
if (kpiStrip) {
  const kpiObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !kpiDone) {
        kpiDone = true;
        $$('.kpi-value', kpiStrip).forEach((el) => {
          const target = parseFloat(el.dataset.target);
          const suffix = el.dataset.suffix || '';
          const decimals = parseInt(el.dataset.decimals || '0', 10);
          const duration = 1100;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(decimals) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
        kpiObserver.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  kpiObserver.observe(kpiStrip);
}

/* ---------- Copy to Clipboard ---------- */
$$('.copy-card').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`);
    } catch {
      showToast(text);
    }
  });
});

/* ---------- Contact Form (mailto) ---------- */
$('#contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#senderName').value.trim();
  const email = $('#senderEmail').value.trim();
  const subject = $('#senderSubject').value.trim();
  const message = $('#senderMessage').value.trim();

  if (!name || !email || !subject || !message) {
    showToast('Please fill out all fields.');
    return;
  }

  const body = `Hi Aniket,\n\n${message}\n\n— ${name} (${email})`;
  const mailto = `mailto:lankeaniket28@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  showToast('Opening your email client…');
  e.target.reset();
});

/* ---------- Init ---------- */
renderProjects();
drawRadarChart();
$$('.reveal').forEach((el) => revealObserver.observe(el));
$('#year').textContent = new Date().getFullYear();
