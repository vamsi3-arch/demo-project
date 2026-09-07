(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;
        const {
            products,
            categories,
            counts
        } = SS.data;

        const state = {
            q: U.qs('q') || '',
            cat: U.qs('cat') || 'all',
            sale: U.qs('sale') === '1',
            price: 'all', // all | under1000 | mid | over3000
            rating: 0, // 0 | 3 | 4 | 4.5
            sort: 'featured',
            shown: 16
        };

        const PRICE_FILTERS = {
            all: () => true,
            under1000: p => p.price < 1000,
            mid: p => p.price >= 1000 && p.price <= 3000,
            over3000: p => p.price > 3000
        };
        const SORTS = {
            featured: (a, b) => b.rating * b.reviews - a.rating * a.reviews,
            'price-asc': (a, b) => a.price - b.price,
            'price-desc': (a, b) => b.price - a.price,
            rating: (a, b) => b.rating - a.rating
        };

        const filtered = () => {
            let list = products;
            if (state.cat !== 'all') list = list.filter(p => p.category === state.cat);
            if (state.sale) list = list.filter(p => p.badge === 'sale');
            list = list.filter(PRICE_FILTERS[state.price]);
            if (state.rating) list = list.filter(p => p.rating >= state.rating);
            if (state.q) {
                const q = state.q.toLowerCase();
                list = list.filter(p => `${p.name} ${p.categoryName}`.toLowerCase().includes(q));
            }
            return [...list].sort(SORTS[state.sort]);
        };

        const renderSidebar = () => {
            document.getElementById('filters').innerHTML = `
        <div class="filter-group">
          <h4>Category</h4>
          <div class="filter-list">
            <button class="filter-item ${state.cat === 'all' ? 'active' : ''}" data-cat="all">All products <span class="tiny muted">${products.length}</span></button>
            ${categories.map(c => `
              <button class="filter-item ${state.cat === c.slug ? 'active' : ''}" data-cat="${c.slug}">
                ${U.esc(c.name)} <span class="tiny muted">${counts[c.slug]}</span>
              </button>`).join('')}
          </div>
        </div>
        <div class="filter-group">
          <h4>Price</h4>
          <div class="chip-row">
            ${[['all', 'Any price'], ['under1000', 'Under ₹1,000'], ['mid', '₹1,000–3,000'], ['over3000', '₹3,000+']]
              .map(([v, l]) => `<button class="chip ${state.price === v ? 'active' : ''}" data-price="${v}">${l}</button>`).join('')}
          </div>
        </div>
        <div class="filter-group">
          <h4>Customer rating</h4>
          <div class="chip-row">
            ${[[0, 'Any'], [3, '3★ & up'], [4, '4★ & up'], [4.5, '4.5★ & up']]
              .map(([v, l]) => `<button class="chip ${state.rating === v ? 'active' : ''}" data-rating="${v}">${l}</button>`).join('')}
          </div>
        </div>
        <div class="filter-group">
          <h4>Offers</h4>
          <div class="chip-row">
            <button class="chip ${state.sale ? 'active' : ''}" data-sale>On sale only</button>
          </div>
        </div>`;
        };

        const renderResults = () => {
            const list = filtered();
            const visible = list.slice(0, state.shown);
            const grid = document.getElementById('product-grid');

            document.getElementById('results-meta').innerHTML =
                `<b>${list.length}</b> ${list.length === 1 ? 'product' : 'products'}${state.q ? ` for “${U.esc(state.q)}”` : ''}`;

            grid.innerHTML = visible.length ?
                ui.cards(visible) +
                (list.length > state.shown ?
                    `<button class="btn btn-outline load-more" id="load-more">Load more (${list.length - state.shown} left)</button>` :
                    '') :
                `<div class="empty" style="grid-column: 1 / -1">
             <div class="big">🔍</div>
             <h3>Nothing found</h3>
             <p class="muted">Try removing a filter or searching for something else.</p>
           </div>`;
        };

        const render = () => {
            renderSidebar();
            renderResults();
        };

        /* ---- events ---- */
        document.getElementById('filters').addEventListener('click', e => {
            const b = e.target.closest('button');
            if (!b) return;
            if (b.dataset.cat) state.cat = b.dataset.cat;
            if (b.dataset.price) state.price = b.dataset.price;
            if (b.dataset.rating) state.rating = +b.dataset.rating;
            if (b.hasAttribute('data-sale')) state.sale = !state.sale;
            state.shown = 16;
            render();
        });

        document.getElementById('product-grid').addEventListener('click', e => {
            if (e.target.id === 'load-more') {
                state.shown += 16;
                renderResults();
            }
        });

        document.getElementById('sort-select').addEventListener('change', e => {
            state.sort = e.target.value;
            renderResults();
        });

        document.getElementById('shop-search').addEventListener('input', U.debounce(e => {
            state.q = e.target.value.trim();
            state.shown = 16;
            renderResults();
        }));

        document.getElementById('filters-toggle').addEventListener('click', () =>
            document.getElementById('filters').classList.toggle('open'));

        /* ---- init ---- */
        document.getElementById('shop-search').value = state.q;
        render();
    });
})();