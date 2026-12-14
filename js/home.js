// Home page: builds the product grid from projects/projects.json.
import { loadSite, loadAllProjects, renderChrome, cardHTML, dateKey, esc } from './common.js';

const grid = document.getElementById('grid');
const filtersEl = document.getElementById('filters');
const sortEl = document.getElementById('sort');
const countEl = document.getElementById('count');

// Filter + sort live in the URL (?skill=FEA&sort=newest) so a filtered view can be shared.
const params = new URLSearchParams(location.search);
const state = { skill: params.get('skill') || 'All', sort: params.get('sort') || 'featured' };

let projects = [];
let miniIntro = '';

init();

async function init() {
  let site;
  try {
    site = await loadSite();
    renderChrome(site, 'projects');
    document.getElementById('intro').textContent = site.intro || '';
    miniIntro = site.miniIntro || '';
  } catch (err) {
    grid.innerHTML = `<li class="empty-state">${esc(err.message)}</li>`;
    return;
  }

  try {
    projects = await loadAllProjects();
  } catch (err) {
    grid.innerHTML = `<li class="empty-state">${esc(err.message)}</li>`;
    return;
  }

  buildFilters(site.filters || []);
  sortEl.value = state.sort === 'newest' ? 'newest' : 'featured';
  sortEl.addEventListener('change', () => { state.sort = sortEl.value; update(); });
  render();
}

function buildFilters(preferred) {
  // Chips = the preferred order from site.json, limited to skills actually used,
  // plus any extra skills a project uses that aren't in the list.
  const used = new Set(projects.flatMap((p) => [...p.skills, p.category]).filter(Boolean));
  const chips = ['All', ...preferred.filter((s) => used.has(s)), ...[...used].filter((s) => !preferred.includes(s)).sort()];
  if (!chips.includes(state.skill)) state.skill = 'All';

  filtersEl.innerHTML = chips
    .map((c) => `<button type="button" class="chip" data-skill="${esc(c)}" aria-pressed="${c === state.skill}">${esc(c)}</button>`)
    .join('');
  filtersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.skill = btn.dataset.skill;
    filtersEl.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    update();
  });
}

function update() {
  const q = new URLSearchParams();
  if (state.skill !== 'All') q.set('skill', state.skill);
  if (state.sort !== 'featured') q.set('sort', state.sort);
  history.replaceState(null, '', q.toString() ? `?${q}` : location.pathname);
  render();
}

function render() {
  const matches = projects.filter((p) => state.skill === 'All' || p.skills.includes(state.skill) || p.category === state.skill);
  let list = matches.filter((p) => !p.mini);

  if (state.sort === 'newest') {
    list = [...list].sort((a, b) => dateKey(b) - dateKey(a) || a.order - b.order);
  } else {
    // Featured first, then the order in projects.json
    list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order);
  }

  countEl.textContent = `${list.length} ${list.length === 1 ? 'project' : 'projects'}`;

  // Quick builds sit in one group in the same grid: it takes the empty slots after the
  // main projects (or a full row of its own), with one rule across the top, and its
  // cards are drawn smaller than the main ones. See layoutQuickBuilds().
  const minis = matches.filter((p) => p.mini).sort((a, b) => a.order - b.order);
  const group = minis.length ? `<li class="qb-group" id="mini-projects" data-main="${list.length}">
      <ul class="qb-grid">
        <li class="qb-tile">
          <h2>Quick Builds</h2>
          ${miniIntro ? `<p>${esc(miniIntro)}</p>` : ''}
          <span class="qb-count">${minis.length} ${minis.length === 1 ? 'build' : 'builds'} <span aria-hidden="true">→</span></span>
        </li>
        ${minis.map((p) => cardHTML(p)).join('')}
      </ul>
    </li>` : '';

  grid.innerHTML = list.length || minis.length
    ? list.map((p, i) => cardHTML(p, { eager: i < 3 })).join('') + group
    : '<li class="empty-state">No projects with that skill yet.</li>';
  layoutQuickBuilds();
}

// Fit the Quick Builds group to the grid's current column count.
function layoutQuickBuilds() {
  const g = grid.querySelector('.qb-group');
  if (!g) return;
  const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
  const free = cols - (Number(g.dataset.main) % cols); // empty slots on the last row
  const span = free >= 2 ? free : cols;                   // one slot is too narrow: take the next row
  g.style.gridColumn = `span ${span}`;
  // One more column inside the group than it spans, so its cards come out ~3/4 size.
  // On narrow screens (2 columns) keep them full size.
  g.style.setProperty('--qb-cols', cols >= 3 ? span + 1 : span);
}
addEventListener('resize', () => requestAnimationFrame(layoutQuickBuilds));
