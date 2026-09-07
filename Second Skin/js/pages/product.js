(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;
        const p = SS.data.byId[U.qs('id')];
        const root = document.getElementById('pdp');

        if (!p) {
            root.innerHTML = `<div class="empty"><div class="big">🧺</div><h3>Product not found</h3>
        <a class="btn btn-primary mt-2" href="shop.html">Back to the shop</a></div>`;
            document.getElementById('reviews').hidden = true;
            document.getElementById('related').hidden = true;
            return;
        }

        document.title = `${p.name} | Second Skin`;
        document.getElementById('pdp-crumb').innerHTML = `
      <a href="index.html">Home</a> / <a href="shop.html">Shop</a> /
      <a href="shop.html?cat=${p.category}">${U.esc(p.categoryName)}</a> / <span class="muted">${U.esc(p.name)}</span>`;

        const sel = {
            color: p.colors[0].name,
            size: p.sizes.length === 1 ? p.sizes[0] : null,
            qty: 1
        };
        const VIEWS = [0, 2, 3, 4]; // 0 = main photo, 2-4 = extra angles (assets/<id>-2.jpg …)
        const viewCands = v => SS.img.candidates(p, v);

        root.innerHTML = `
      <div class="gallery">
        <div class="gallery-main" id="gal-main" style="background:linear-gradient(135deg,${p.gradient[0]},${p.gradient[1]})">
          ${SS.img.tag(p, 'gal-img')}
        </div>
        <div class="gallery-thumbs" id="gal-thumbs">
          ${VIEWS.map(v => `
            <button class="gthumb ${v === 0 ? 'active' : ''}" data-view="${v}" aria-label="View ${v}">
              <img src="${U.esc(viewCands(v)[0])}" alt="${U.esc(p.name)} — view ${v}"
                data-next="${viewCands(v).slice(1).join('|')}"
                onerror="SS.img.thumbFail(this)">
            </button>`).join('')}
        </div>
      </div>

      <div class="pdp-info">
        <div class="pc-cat">${U.esc(p.categoryName)}</div>
        <h1>${U.esc(p.name)}</h1>
        <div class="mt-1">${ui.stars(p.rating, p.reviews)}</div>
        <div class="pdp-price">${ui.priceHTML(p)}</div>
        <p class="tiny muted">Inclusive of all taxes · Free shipping over ₹1,999</p>
        <p class="mt-2">${U.esc(p.description)}</p>

        <div class="option-label">Colour — <span id="sel-color">${U.esc(sel.color)}</span></div>
        <div class="swatches">
          ${p.colors.map((c, i) => `
            <button class="swatch ${i === 0 ? 'active' : ''}" style="background:${c.hex}"
              data-color="${U.esc(c.name)}" title="${U.esc(c.name)}" aria-label="${U.esc(c.name)}"></button>`).join('')}
        </div>

        <div class="option-label">Size${p.sizes.length > 1 ? ' <span class="tiny muted">(please choose)</span>' : ''}</div>
        <div class="size-chips">
          ${p.sizes.map(s => `
            <button class="size-chip ${p.sizes.length === 1 ? 'active' : ''}" data-size="${U.esc(s)}">${U.esc(s)}</button>`).join('')}
        </div>

        <div class="option-label">Quantity</div>
        <div class="row">
          <div class="qty">
            <button id="qty-minus" aria-label="Decrease">−</button>
            <span id="qty-val">1</span>
            <button id="qty-plus" aria-label="Increase">+</button>
          </div>
          <span class="tiny muted">${p.stock} in stock</span>
        </div>

        <div class="pdp-actions">
          <button class="btn btn-primary btn-lg" id="add-cart">Add to cart</button>
          <button class="btn btn-outline btn-lg" data-wish="${p.id}" data-wish-label="Wishlist">
            ${SS.wish.has(p.id) ? '♥' : '♡'} Wishlist
          </button>
        </div>
        <p class="tiny muted mt-2">🚚 Delivery in 3–5 days · ↩ 15-day easy returns · 🔒 Secure checkout</p>
      </div>`;

        /* gallery — click a thumb to swap the main image */
        const mainImg = document.querySelector('#gal-main img');
        const setMain = v => {
            if (!mainImg) return; // already fell back to the emoji tile
            const c = viewCands(v);
            mainImg.dataset.next = c.slice(1).join('|');
            mainImg.src = c[0];
        };
        document.getElementById('gal-thumbs').addEventListener('click', e => {
            const t = e.target.closest('.gthumb');
            if (!t) return;
            document.querySelectorAll('.gthumb').forEach(x => x.classList.remove('active'));
            t.classList.add('active');
            setMain(+t.dataset.view);
        });

        /* options */
        document.querySelectorAll('.swatch').forEach(s => s.addEventListener('click', () => {
            document.querySelectorAll('.swatch').forEach(x => x.classList.remove('active'));
            s.classList.add('active');
            sel.color = s.dataset.color;
            document.getElementById('sel-color').textContent = sel.color;
        }));

        document.querySelectorAll('.size-chip').forEach(s => s.addEventListener('click', () => {
            document.querySelectorAll('.size-chip').forEach(x => x.classList.remove('active'));
            s.classList.add('active');
            sel.size = s.dataset.size;
        }));

        /* quantity */
        const qtyVal = document.getElementById('qty-val');
        document.getElementById('qty-minus').onclick = () => {
            sel.qty = Math.max(1, sel.qty - 1);
            qtyVal.textContent = sel.qty;
        };
        document.getElementById('qty-plus').onclick = () => {
            sel.qty = Math.min(p.stock, sel.qty + 1);
            qtyVal.textContent = sel.qty;
        };

        /* add to cart */
        document.getElementById('add-cart').onclick = () => {
            if (p.sizes.length > 1 && !sel.size) return ui.toast('Please select a size first.', 'error');
            SS.cart.add(p.id, {
                qty: sel.qty,
                size: sel.size,
                color: sel.color
            });
            ui.refreshBadges();
            ui.toast(`${p.name} added to cart`, 'success');
        };

        /* ---- reviews ---- */
        const renderReviews = () => {
            const mine = (SS.store.get().reviews[p.id] || []).slice().reverse();
            const all = [...mine, ...SS.data.productReviews(p)];
            const avg = all.length ? all.reduce((s, r) => s + r.rating, 0) / all.length : p.rating;
            const dist = [5, 4, 3, 2, 1].map(n => all.filter(r => r.rating === n).length);

            document.getElementById('reviews').innerHTML = `
        <h2 class="mb-2">Reviews &amp; ratings</h2>
        <div class="reviews-grid">
          <div>
            <div class="rating-big">${avg.toFixed(1)}</div>
            <div>${ui.stars(avg)}</div>
            <div class="tiny muted">${all.length} ratings</div>
            <div class="mt-2">
              ${[5, 4, 3, 2, 1].map((n, i) => `
                <div class="rating-bar">
                  <span>${n}★</span>
                  <div class="track"><div class="fill" style="width:${all.length ? (dist[i] / all.length) * 100 : 0}%"></div></div>
                  <span class="muted">${dist[i]}</span>
                </div>`).join('')}
            </div>
            ${SS.auth.current() ? `
              <form class="review-form mt-3" id="review-form">
                <div class="field">
                  <label>Your rating</label>
                  <div class="star-input" id="star-input" title="Click to rate">★★★★★</div>
                </div>
                <div class="field">
                  <label>Your review</label>
                  <textarea id="review-text" placeholder="Fit, fabric, colour — tell others what you think…"></textarea>
                </div>
                <button class="btn btn-primary btn-sm">Submit review</button>
              </form>` : `<p class="small muted mt-2"><a class="link" href="login.html">Log in</a> to write a review.</p>`}
          </div>
          <div>
            ${all.map(r => `
              <div class="review-card mb-2">
                <div class="between">
                  <b>${U.esc(r.name)}</b>
                  <span class="tiny muted">${U.dateFmt(r.date)}${r.verified ? ' · ✓ Verified purchase' : ''}</span>
                </div>
                <div>${ui.stars(r.rating)}</div>
                <p class="small mt-1">${U.esc(r.text)}</p>
              </div>`).join('')}
          </div>
        </div>`;

            const form = document.getElementById('review-form');
            if (!form) return;
            const starInput = document.getElementById('star-input');
            let rating = 5;
            starInput.addEventListener('click', e => {
                const rect = starInput.getBoundingClientRect();
                rating = Math.max(1, Math.min(5, Math.ceil(((e.clientX - rect.left) / rect.width) * 5)));
                starInput.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);
            });
            form.addEventListener('submit', e => {
                e.preventDefault();
                const text = document.getElementById('review-text').value.trim();
                if (text.length < 10) return ui.toast('Review should be at least 10 characters.', 'error');
                const store = SS.store.get();
                (store.reviews[p.id] ||= []).push({
                    name: SS.auth.current().name,
                    rating,
                    text,
                    date: Date.now(),
                    verified: true
                });
                SS.store.save();
                ui.toast('Thanks for your review!', 'success');
                renderReviews();
            });
        };

        /* ---- recommendations ---- */
        const related = SS.data.products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
        document.getElementById('related').innerHTML = `
      <h2 class="mb-2">You may also like</h2>
      <div class="product-grid">${ui.cards(related)}</div>`;

        renderReviews();
    });
})();