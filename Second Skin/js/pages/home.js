(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;
        const {
            products,
            categories,
            counts
        } = SS.data;

        document.getElementById('home-categories').innerHTML = categories.map(c => `
      <a class="cat-card" href="shop.html?cat=${c.slug}">
        <div class="cat-emoji">${c.emoji}</div>
        <div class="cat-name">${U.esc(c.name)}</div>
        <div class="tiny muted">${counts[c.slug]} styles</div>
      </a>`).join('');

        const trending = products.filter(p => p.rating >= 4.7).sort((a, b) => b.reviews - a.reviews).slice(0, 8);
        document.getElementById('home-trending').innerHTML = ui.cards(trending);

        document.getElementById('home-new').innerHTML =
            ui.cards(products.filter(p => p.badge === 'new').slice(0, 8));

        const deals = products
            .filter(p => p.oldPrice)
            .sort((a, b) => (1 - b.price / b.oldPrice) - (1 - a.price / a.oldPrice))
            .slice(0, 8);
        document.getElementById('home-deals').innerHTML = ui.cards(deals);
    });
})();