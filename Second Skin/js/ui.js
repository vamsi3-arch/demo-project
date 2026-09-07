window.SS = window.SS || {};

(() => {
    const U = SS.utils;
    const {
        esc,
        money
    } = U;
    const ASSET_EXTS = ['jpg', 'png', 'webp'];
    const IMAGE_MAP = {
        // 'tshirts-1': 'assets/my-blue-tee.jpg',
        // 'jeans-7':   'assets/IMG_2043.jpg',
    };
    const CATEGORY_IMAGES = {
        // dresses: 'assets/dress-hero.jpg',
    };

    const img = {
        /* Ordered list of URLs to try for a product (view 0 = main,
           view 2/3/4 = extra gallery angles on the product page). */
        candidates(p, view = 0) {
            const list = [];
            const suffix = view > 0 ? `-${view}` : '';
            if (view === 0 && IMAGE_MAP[p.id]) list.push(IMAGE_MAP[p.id]);
            ASSET_EXTS.forEach(ext => list.push(`assets/${p.id}${suffix}.${ext}`));
            if (view === 0 && CATEGORY_IMAGES[p.category]) list.push(CATEGORY_IMAGES[p.category]);
            return list;
        },

        url(p) {
            return this.candidates(p)[0];
        },

        catImage(slug) {
            return CATEGORY_IMAGES[slug] || null;
        },

        /* An <img> that walks the candidate list on error and finally
           swaps itself for the emoji tile — nothing ever looks broken. */
        tag(p, cls = '') {
            const c = this.candidates(p);
            return `<img src="${esc(c[0])}" class="${cls}" alt="${esc(p.name)}" loading="lazy"
        data-emoji="${esc(p.emoji || '🖤')}"
        data-g="${p.gradient ? p.gradient.join('|') : ''}"
        data-next="${c.slice(1).join('|')}"
        onerror="SS.img.failed(this)">`;
        },

        /* onerror handlers — don't call manually. */
        failed(el) {
            const next = (el.dataset.next || '').split('|').filter(Boolean);
            if (next.length) {
                el.src = next[0];
                el.dataset.next = next.slice(1).join('|');
                return;
            }
            const g = (el.dataset.g || '#e8e2d6|#cfc6b4').split('|');
            const tile = document.createElement('div');
            tile.className = (el.className ? el.className + ' ' : '') + 'ss-emoji';
            tile.setAttribute('aria-label', el.alt || '');
            tile.style.background = `linear-gradient(135deg, ${g[0]}, ${g[1]})`;
            tile.textContent = el.dataset.emoji || '🖤';
            el.replaceWith(tile);
        },

        thumbFail(el) {
            const next = (el.dataset.next || '').split('|').filter(Boolean);
            if (next.length) {
                el.src = next[0];
                el.dataset.next = next.slice(1).join('|');
                return;
            }
            el.closest('.gthumb')?.remove(); // hide missing gallery thumbs
        }
    };
    SS.img = img;

    /* ---------- Theme ---------- */
    const theme = {
        get: () => document.documentElement.dataset.theme || 'light',
        set(t) {
            document.documentElement.dataset.theme = t;
            localStorage.setItem('ss-theme', t);
        },
        toggle() {
            const t = this.get() === 'dark' ? 'light' : 'dark';
            this.set(t);
            return t;
        }
    };

    /* ---------- Toasts ---------- */
    const toast = (msg, type = 'info') => {
        let stack = document.querySelector('.toast-stack');
        if (!stack) {
            stack = document.createElement('div');
            stack.className = 'toast-stack';
            document.body.appendChild(stack);
        }
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
        el.innerHTML = `<span>${icon}</span><span>${esc(msg)}</span>`;
        stack.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            setTimeout(() => el.remove(), 350);
        }, 2600);
    };

    /* ---------- Modal ---------- */
    const hide = () => document.querySelectorAll('.modal-backdrop').forEach(m => m.remove());

    const modal = {
        show(html) {
            hide();
            const back = document.createElement('div');
            back.className = 'modal-backdrop';
            back.innerHTML = `
        <div class="modal" role="dialog" aria-modal="true">
          <button class="modal-close icon-btn" aria-label="Close">✕</button>
          <div class="modal-body">${html}</div>
        </div>`;
            back.addEventListener('click', e => {
                if (e.target === back || e.target.closest('.modal-close')) hide();
            });
            document.body.appendChild(back);
        }
    };

    const confirm = (message, {
            okText = 'Confirm',
            danger = false
        } = {}) =>
        new Promise(resolve => {
            modal.show(`
        <h3 class="mb-2">${esc(message)}</h3>
        <div class="row" style="justify-content: flex-end">
          <button class="btn btn-ghost" data-no>Cancel</button>
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-ok>${esc(okText)}</button>
        </div>`);
            const back = document.querySelector('.modal-backdrop');
            back.querySelector('[data-ok]').onclick = () => {
                hide();
                resolve(true);
            };
            back.querySelector('[data-no]').onclick = () => {
                hide();
                resolve(false);
            };
            back.addEventListener('click', e => {
                if (e.target === back) resolve(false);
            });
        });

    /* ---------- Reusable renderers ---------- */
    const stars = (rating, count = null) =>
        `<span class="stars" title="${rating} / 5">${'★'.repeat(Math.round(rating))}${'☆'.repeat(5 - Math.round(rating))}</span>` +
        (count !== null ? ` <span class="muted small">(${count})</span>` : '');

    const priceHTML = p =>
        `<span class="price-now">${money(p.price)}</span>` +
        (p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span><span class="discount">${Math.round((1 - p.price / p.oldPrice) * 100)}% off</span>` : '');

    const productCard = p => `
    <article class="product-card">
      <a class="pc-media" href="product.html?id=${p.id}" style="background:linear-gradient(135deg,${p.gradient[0]},${p.gradient[1]})">
        ${img.tag(p, 'pc-img')}
        ${p.badge ? `<span class="pc-badge ${p.badge}">${p.badge === 'sale' ? 'Sale' : 'New'}</span>` : ''}
      </a>
      <button class="pc-wish ${SS.wish.has(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save to wishlist">${SS.wish.has(p.id) ? '♥' : '♡'}</button>
      <div class="pc-body">
        <div class="pc-cat">${esc(p.categoryName)}</div>
        <a class="pc-name" href="product.html?id=${p.id}">${esc(p.name)}</a>
        <div>${stars(p.rating, p.reviews)}</div>
        <div class="mt-1">${priceHTML(p)}</div>
      </div>
    </article>`;

    const cards = list => list.map(productCard).join('');

    /* ---------- Shared address form ---------- */
    const addressForm = () => `
    <div class="field-row">
      <div class="field"><label>Full name</label><input name="name" required><div class="error">Enter the recipient's name.</div></div>
      <div class="field"><label>Mobile number</label><input name="phone" maxlength="10" inputmode="numeric" required><div class="error">Enter a valid 10-digit mobile number.</div></div>
    </div>
    <div class="field"><label>Address (house no, street, area)</label><input name="line1" required><div class="error">Address is required.</div></div>
    <div class="field-row">
      <div class="field"><label>City</label><input name="city" required><div class="error">City is required.</div></div>
      <div class="field"><label>Pincode</label><input name="pincode" maxlength="6" inputmode="numeric" required><div class="error">Enter a valid 6-digit pincode.</div></div>
    </div>
    <div class="field"><label>State</label><input name="state" required><div class="error">State is required.</div></div>`;

    const readAddressForm = form => {
        const data = Object.fromEntries(new FormData(form));
        const checks = {
            name: v => v.trim().length >= 2,
            phone: v => U.isPhone(v),
            line1: v => v.trim().length >= 5,
            city: v => v.trim().length >= 2,
            pincode: v => U.isPincode(v),
            state: v => v.trim().length >= 2
        };
        let ok = true;
        for (const [field, test] of Object.entries(checks)) {
            const valid = test(data[field] || '');
            form.elements[field].closest('.field').classList.toggle('invalid', !valid);
            if (!valid) ok = false;
        }
        return ok ? data : null;
    };

    /* ---------- Header ---------- */
    const renderHeader = () => {
        const el = document.getElementById('site-header');
        if (!el) return;
        const user = SS.auth.current();
        const q = U.qs('q') || '';
        const drawerLinks = [
            ['Home', 'index.html'],
            ['Shop', 'shop.html'],
            ['Sale', 'shop.html?sale=1'],
            ['Orders', 'orders.html'],
            ['Wishlist', 'wishlist.html'],
            ['Profile', 'profile.html']
        ];

        el.innerHTML = `
      <div class="container nav-wrap">
        <button class="icon-btn hamburger" id="nav-toggle" aria-label="Open menu">☰</button>
        <a class="brand" href="index.html">Second<span>Skin</span></a>
        <nav class="nav-links">
          <a class="nav-link" href="index.html">Home</a>
          <a class="nav-link" href="shop.html">Shop</a>
          <a class="nav-link" href="shop.html?sale=1">Sale</a>
          <a class="nav-link" href="orders.html">Orders</a>
        </nav>
        <form class="nav-search" id="nav-search" role="search">
          <input type="search" placeholder="Search 480+ styles…" value="${esc(q)}" aria-label="Search products">
        </form>
        <div class="row" style="gap: 2px">
          <button class="icon-btn" id="theme-toggle" title="Toggle theme">${theme.get() === 'dark' ? '☀️' : '🌙'}</button>
          <a class="icon-btn" href="wishlist.html" title="Wishlist">♡<span class="badge-count" data-wish-badge></span></a>
          <a class="icon-btn" href="cart.html" title="Cart">🛍<span class="badge-count" data-cart-badge></span></a>
          <div class="dropdown" id="account-dd">
            <button class="icon-btn" data-dd-toggle title="Account">👤</button>
            <div class="dropdown-menu">
              ${user ? `
                <div class="dropdown-head"><b>${esc(user.name)}</b><div class="tiny muted">${esc(user.email)}</div></div>
                <a href="profile.html">My profile</a>
                <a href="orders.html">My orders</a>
                <a href="wishlist.html">Wishlist</a>
                <button id="logout-btn">Log out</button>` : `
                <a href="login.html">Log in</a>
                <a href="register.html">Create account</a>`}
            </div>
          </div>
        </div>
      </div>
      <div class="nav-drawer" id="nav-drawer">
        <div class="drawer-backdrop" data-drawer-close></div>
        <div class="drawer-panel">
          <form class="drawer-search" id="drawer-search"><input type="search" placeholder="Search products…"></form>
          <nav class="drawer-links">${drawerLinks.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</nav>
        </div>
      </div>`;
    };

    /* ---------- Footer ---------- */
    const renderFooter = () => {
        const el = document.getElementById('site-footer');
        if (!el) return;
        const cats = SS.data.categories.slice(0, 6);
        el.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a class="brand" href="index.html">Second<span>Skin</span></a>
            <p class="muted small mt-1">Premium basics and statement pieces, designed in-house. A demo store built with vanilla HTML, CSS and JavaScript.</p>
          </div>
          <div><div class="footer-title">Shop</div><div class="footer-list">
            ${cats.map(c => `<a href="shop.html?cat=${c.slug}">${esc(c.name)}</a>`).join('')}
          </div></div>
          <div><div class="footer-title">Account</div><div class="footer-list">
            <a href="profile.html">My profile</a><a href="orders.html">My orders</a>
            <a href="wishlist.html">Wishlist</a><a href="cart.html">Cart</a>
          </div></div>
          <div><div class="footer-title">Company</div><div class="footer-list">
            <a href="#">About</a><a href="#">Sustainability</a><a href="#">Contact</a><a href="#">Seller central</a>
          </div></div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} Second Skin. Demo project — no real transactions.</span>
          <span>UPI · Cards · Net Banking · Wallet</span>
        </div>
      </div>`;
    };

    /* ---------- Live badges ---------- */
    const refreshBadges = () => {
        document.querySelectorAll('[data-cart-badge]').forEach(b => (b.textContent = SS.cart.count() || ''));
        document.querySelectorAll('[data-wish-badge]').forEach(b => (b.textContent = SS.wish.count() || ''));
    };

    /* ---------- Mount shared chrome on every page ---------- */
    const mountChrome = () => {
        renderHeader();
        renderFooter();

        const goSearch = val => {
            const v = val.trim();
            location.href = v ? `shop.html?q=${encodeURIComponent(v)}` : 'shop.html';
        };
        document.getElementById('nav-search')?.addEventListener('submit', e => {
            e.preventDefault();
            goSearch(e.target.querySelector('input').value);
        });
        document.getElementById('drawer-search')?.addEventListener('submit', e => {
            e.preventDefault();
            goSearch(e.target.querySelector('input').value);
        });

        document.getElementById('theme-toggle')?.addEventListener('click', e => {
            e.currentTarget.textContent = theme.toggle() === 'dark' ? '☀️' : '🌙';
        });

        const drawer = document.getElementById('nav-drawer');
        document.getElementById('nav-toggle')?.addEventListener('click', () => drawer.classList.toggle('open'));
        document.querySelectorAll('[data-drawer-close]').forEach(b => b.addEventListener('click', () => drawer.classList.remove('open')));

        const dd = document.getElementById('account-dd');
        dd?.querySelector('[data-dd-toggle]').addEventListener('click', e => {
            e.stopPropagation();
            dd.classList.toggle('open');
        });
        document.addEventListener('click', e => {
            if (dd && !e.target.closest('#account-dd')) dd.classList.remove('open');
        });
        document.getElementById('logout-btn')?.addEventListener('click', () => SS.auth.logout());

        refreshBadges();
    };

    /* Wishlist hearts work on every page (event delegation). */
    document.addEventListener('click', e => {
        const btn = e.target.closest('[data-wish]');
        if (!btn) return;
        const on = SS.wish.toggle(btn.dataset.wish);
        btn.classList.toggle('on', on);
        btn.textContent = btn.dataset.wishLabel ? `${on ? '♥' : '♡'} ${btn.dataset.wishLabel}` : (on ? '♥' : '♡');
        refreshBadges();
        toast(on ? 'Saved to wishlist' : 'Removed from wishlist', 'success');
    });

    SS.ui = {
        theme,
        toast,
        modal,
        confirm,
        stars,
        priceHTML,
        productCard,
        cards,
        addressForm,
        readAddressForm,
        mountChrome,
        refreshBadges
    };
})();