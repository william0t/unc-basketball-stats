/* ============================================================
   UNC Basketball Stats — App Logic
   Handles filtering, sorting, stats calculation, and rendering
   ============================================================ */

// ---------- State ----------
const state = {
  filters: {
    decade:   'all',
    location: 'all',
    result:   'all',
    gameType: 'all',
  },
  sort: 'date-desc',
};

// ---------- Derived filter options (from data) ----------
const DECADES   = ['all', '2020s', '2010s', '2000s', '1990s', '1980s'];
const LOCATIONS = ['all', 'Home', 'Away', 'Neutral'];
const RESULTS   = ['all', 'W', 'L'];
const GAMETYPES = ['all', 'Regular Season', 'NCAA Tournament', 'ACC Tournament'];

// ---------- Filter helpers ----------
function matchesFilters(game) {
  const { decade, location, result, gameType } = state.filters;

  if (decade   !== 'all' && game.decade                   !== decade)   return false;
  if (location !== 'all' && game.dukeGame.location        !== location) return false;
  if (result   !== 'all' && game.nextGame.result          !== result)   return false;
  if (gameType !== 'all' && game.dukeGame.gameType        !== gameType &&
      !game.nextGame.context?.includes(gameType)) return false;

  return true;
}

function getFilteredSorted() {
  let data = GAME_DATA.filter(matchesFilters);

  switch (state.sort) {
    case 'date-desc':  data.sort((a, b) => b.dukeGame.dateISO.localeCompare(a.dukeGame.dateISO)); break;
    case 'date-asc':   data.sort((a, b) => a.dukeGame.dateISO.localeCompare(b.dukeGame.dateISO)); break;
    case 'margin-desc':data.sort((a, b) => b.dukeGame.margin - a.dukeGame.margin); break;
    case 'margin-asc': data.sort((a, b) => a.dukeGame.margin - b.dukeGame.margin); break;
  }

  return data;
}

// ---------- Stats calculation ----------
function calcStats(data) {
  const total       = data.length;
  const wins        = data.filter(g => g.nextGame.result === 'W').length;
  const losses      = total - wins;
  const winPct      = total ? Math.round((wins / total) * 100) : 0;
  const avgDukeMargin   = total
    ? Math.round(data.reduce((s, g) => s + g.dukeGame.margin, 0) / total * 10) / 10
    : 0;
  const avgNextMargin   = total
    ? Math.round(data.reduce((s, g) => s + g.nextGame.margin, 0) / total * 10) / 10
    : 0;

  return { total, wins, losses, winPct, avgDukeMargin, avgNextMargin };
}

// ---------- Render helpers ----------
function locationBadgeClass(loc) {
  if (loc === 'Home')    return 'badge-location-home';
  if (loc === 'Away')    return 'badge-location-away';
  return 'badge-location-neutral';
}

function marginLabel(margin) {
  if (margin > 0) return `+${margin}`;
  return `${margin}`;
}

function marginClass(margin) {
  return margin >= 0 ? 'positive' : 'negative';
}

function gameTypeLabel(type) {
  if (type === 'NCAA Tournament') return 'NCAA Tourney';
  return type;
}

// ---------- Render a single card ----------
function renderCard(game) {
  const { dukeGame: dg, nextGame: ng } = game;

  const nextResultClass = ng.result === 'W' ? 'win' : 'loss';
  const nextResultIcon  = ng.result === 'W' ? '&#x2714;' : '&#x2718;';
  const locClass        = locationBadgeClass(dg.location);

  return `
    <article class="game-card">
      <div class="card-header">
        <span class="card-season">${game.season}</span>
        <div class="card-badges">
          <span class="badge badge-gametype">${gameTypeLabel(dg.gameType)}</span>
          <span class="badge ${locClass}">${dg.location === 'Neutral' ? 'Neutral Site' : dg.location + ' vs Duke'}</span>
        </div>
      </div>

      <div class="card-body">
        <!-- Duke win panel -->
        <div class="card-panel panel-duke">
          <div class="panel-label win-label">UNC wins vs Duke</div>
          <div class="score-row">
            <span class="score-main">UNC ${dg.uncScore}</span>
            <span class="score-vs">–</span>
            <span class="score-opponent">Duke ${dg.dukeScore}</span>
          </div>
          <div>
            <span class="score-margin ${marginClass(dg.margin)}">
              ${marginLabel(dg.margin)} margin
            </span>
          </div>
          <div class="meta-row">
            <span class="meta-icon">&#128197;</span>
            <span>${dg.date}</span>
          </div>
          <div class="meta-row">
            <span class="meta-icon">&#128205;</span>
            <span>${dg.venue}</span>
          </div>
          ${dg.notes ? `<p class="notes-text">${dg.notes}</p>` : ''}
        </div>

        <div class="card-divider"></div>

        <!-- Next game panel -->
        <div class="card-panel panel-next">
          <div class="panel-label next-label">Next game</div>
          <span class="result-pill ${nextResultClass}">${nextResultIcon} ${ng.result === 'W' ? 'Win' : 'Loss'}</span>
          <div class="score-row">
            <span class="score-main">UNC ${ng.uncScore}</span>
            <span class="score-vs">–</span>
            <span class="score-opponent">${ng.opponent} ${ng.oppScore}</span>
          </div>
          <div>
            <span class="score-margin ${marginClass(ng.margin)}">
              ${marginLabel(ng.margin)} margin
            </span>
          </div>
          <div class="meta-row">
            <span class="meta-icon">&#128197;</span>
            <span>${ng.date}</span>
          </div>
          <div class="meta-row">
            <span class="meta-icon">&#127968;</span>
            <span>${ng.location}</span>
          </div>
          ${ng.context ? `<span class="context-label">${ng.context}</span>` : ''}
        </div>
      </div>
    </article>
  `;
}

// ---------- Render the full view ----------
function render() {
  const filtered = getFilteredSorted();
  const stats    = calcStats(filtered);

  // Stats dashboard
  document.getElementById('stat-total').textContent    = stats.total;
  document.getElementById('stat-wins').textContent     = stats.wins;
  document.getElementById('stat-losses').textContent   = stats.losses;
  document.getElementById('stat-win-pct').textContent  = stats.winPct + '%';
  document.getElementById('stat-duke-margin').textContent = '+' + stats.avgDukeMargin;
  document.getElementById('stat-next-margin').textContent =
    (stats.avgNextMargin >= 0 ? '+' : '') + stats.avgNextMargin;

  // Results count
  document.getElementById('results-count').innerHTML =
    `Showing <span>${filtered.length}</span> game${filtered.length !== 1 ? 's' : ''}`;

  // Cards
  const grid = document.getElementById('cards-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">&#127944;</span>
        <h3>No games match your filters</h3>
        <p>Try adjusting or clearing the filters above.</p>
      </div>
    `;
  } else {
    grid.innerHTML = filtered.map(renderCard).join('');
  }
}

// ---------- Filter button setup ----------
function setupFilterButtons() {
  // Helper to build a group
  function buildGroup(containerId, options, filterKey, labelMap) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = options.map(opt => {
      const label = labelMap ? (labelMap[opt] || opt) : (opt === 'all' ? 'All' : opt);
      return `<button class="filter-btn${state.filters[filterKey] === opt ? ' active' : ''}"
                      data-filter="${filterKey}"
                      data-value="${opt}">${label}</button>`;
    }).join('');
  }

  const resultLabels = { all: 'All', W: 'Win', L: 'Loss' };
  const gameTypeLabels = {
    all: 'All',
    'Regular Season': 'Regular Season',
    'NCAA Tournament': 'NCAA Tournament',
    'ACC Tournament': 'ACC Tournament',
  };

  buildGroup('filter-decade',   DECADES,   'decade',   null);
  buildGroup('filter-location', LOCATIONS, 'location', null);
  buildGroup('filter-result',   RESULTS,   'result',   resultLabels);
  buildGroup('filter-gametype', GAMETYPES, 'gameType', gameTypeLabels);
}

// ---------- Event delegation for filters ----------
function attachFilterListeners() {
  document.getElementById('filter-panel').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    const key   = btn.dataset.filter;
    const value = btn.dataset.value;

    state.filters[key] = value;

    // Update active class within this group
    const group = btn.closest('.filter-buttons');
    group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    render();
  });
}

// ---------- Sort listener ----------
function attachSortListener() {
  const sel = document.getElementById('sort-select');
  if (!sel) return;
  sel.addEventListener('change', (e) => {
    state.sort = e.target.value;
    render();
  });
}

// ---------- Init ----------
function init() {
  setupFilterButtons();
  attachFilterListeners();
  attachSortListener();
  render();
}

document.addEventListener('DOMContentLoaded', init);
