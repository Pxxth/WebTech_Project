// Browse page: filtering, sorting, and animated reflow
(function () {
  if (!window.COMICS) return;
  const grid = document.getElementById('catalogGrid');
  const sortSelect = document.getElementById('sortSelect');
  const filterToggle = document.getElementById('filterToggle');
  const filterPanel = document.getElementById('filterPanel');
  const clearBtn = document.getElementById('clearFilters');

  let selected = { publishers: new Set(), genres: new Set(), characters: new Set() };
  let current = [...window.COMICS];

  // Build filter chips from data
  const uniq = (arr) => [...new Set(arr)].sort();
  const pubs = uniq(window.COMICS.map(c => c.publisher));
  const gens = uniq(window.COMICS.flatMap(c => c.genres));
  const chars = uniq(window.COMICS.flatMap(c => c.characters));

  const buildChips = (items, containerId, type) => {
    const el = document.getElementById(containerId);
    el.innerHTML = items.map(v => `<button class="chip-btn" data-type="${type}" data-val="${v}">${v}</button>`).join('');
  };
  buildChips(pubs, 'publisherFilters', 'publisher');
  buildChips(gens, 'genreFilters', 'genre');
  buildChips(chars, 'characterFilters', 'character');

  // Toggle chip selection
  filterPanel.addEventListener('click', (e) => {
    const b = e.target.closest('.chip-btn'); if (!b) return;
    const type = b.dataset.type, val = b.dataset.val;
    const set = type === 'publisher' ? selected.publishers : type === 'genre' ? selected.genres : selected.characters;
    if (b.classList.toggle('active')) set.add(val); else set.delete(val);
    render();
  });

  // Filter panel animation
  filterToggle.addEventListener('click', () => {
    const open = filterPanel.classList.toggle('open');
    filterToggle.setAttribute('aria-expanded', String(open));
    filterPanel.setAttribute('aria-hidden', String(!open));
  });

  // Clear filters
  clearBtn.addEventListener('click', () => {
    selected.publishers.clear(); selected.genres.clear(); selected.characters.clear();
    document.querySelectorAll('.chip-btn.active').forEach(b => b.classList.remove('active'));
    render();
  });

  // Sorting
  sortSelect.addEventListener('change', render);

  const sorters = {
    'date_desc': (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate),
    'price_asc': (a, b) => a.price - b.price,
    'title_asc': (a, b) => a.title.localeCompare(b.title)
  };

  function applyFilters(list) {
    return list.filter(c => {
      const pubOk = selected.publishers.size ? selected.publishers.has(c.publisher) : true;
      const genOk = selected.genres.size ? c.genres.some(g => selected.genres.has(g)) : true;
      const charOk = selected.characters.size ? c.characters.some(ch => selected.characters.has(ch)) : true;
      return pubOk && genOk && charOk;
    });
  }

  function render() {
    current = applyFilters([...window.COMICS]);
    current.sort(sorters[sortSelect.value] || sorters['date_desc']);
    // Smooth reflow: fade out hidden, and re-generate
    grid.innerHTML = current.map(c => cardHTML(c)).join('');
    window.observeEntrance('#catalogGrid .card');
  }

  function cardHTML(c) {
    return `
    <div class="card">
      <a href="comic-detail.html?id=${encodeURIComponent(c.id)}" aria-label="${c.title} details">
        <img src="${c.image}" alt="${c.title} cover" loading="lazy" />
        <div class="card-body">
          <div class="card-title">${c.title}</div>
          <div class="chip">${c.publisher}</div>
          <div class="price">$${c.price.toFixed(2)}</div>
        </div>
      </a>
    </div>`;
  }

  // Initial render
  render();
})();