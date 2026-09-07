(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;
        const root = document.getElementById('wishlist-root');

        const render = () => {
            const items = SS.wish.ids().map(id => SS.data.byId[id]).filter(Boolean);
            root.innerHTML = items.length ? `
        <div class="between mb-3">
          <h1>My wishlist</h1>
          <span class="muted small">${items.length} saved</span>
        </div>
        <div class="product-grid">${ui.cards(items)}</div>` : `
        <div class="empty">
          <div class="big">♡</div>
          <h3>Your wishlist is empty</h3>
          <p class="muted">Tap the heart on any product to save it for later.</p>
          <a class="btn btn-primary mt-2" href="shop.html">Find something you love</a>
        </div>`;
        };

        /* Re-render when a heart is toggled (ui.js handles the toggle itself). */
        document.addEventListener('click', e => {
            if (e.target.closest('[data-wish]')) setTimeout(render, 0);
        });

        render();
    });
})();