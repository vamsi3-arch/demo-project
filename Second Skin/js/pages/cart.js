(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;
        const root = document.getElementById('cart-root');

        const render = () => {
            const lines = SS.cart.detailed();
            const t = SS.cart.totals();

            if (!lines.length) {
                root.innerHTML = `
          <div class="empty">
            <div class="big">🛍</div>
            <h3>Your cart is empty</h3>
            <p class="muted">Looks like you haven't added anything yet.</p>
            <a class="btn btn-primary mt-2" href="shop.html">Start shopping</a>
          </div>`;
                return;
            }

            root.innerHTML = `
        <div class="cart-layout">
          <div>
            ${lines.map(l => `
              <div class="cart-line">
                <a class="cl-media" href="product.html?id=${l.id}" style="background:linear-gradient(135deg,${l.gradient[0]},${l.gradient[1]})">
                  ${SS.img.tag(l, 'cl-img')}
                </a>
                <div>
                  <a class="pc-name" href="product.html?id=${l.id}"><b>${U.esc(l.name)}</b></a>
                  <div class="tiny muted mt-1">${l.size !== 'One Size' ? `Size ${U.esc(l.size)} · ` : ''}Colour: ${U.esc(l.color)}</div>
                  <div class="row mt-2">
                    <div class="qty">
                      <button data-dec="${U.esc(l.key)}" aria-label="Decrease">−</button>
                      <span>${l.qty}</span>
                      <button data-inc="${U.esc(l.key)}" aria-label="Increase">+</button>
                    </div>
                    <button class="btn btn-ghost btn-sm" data-remove="${U.esc(l.key)}">Remove</button>
                  </div>
                </div>
                <div class="cl-right">
                  <div class="price-now">${U.money(l.lineTotal)}</div>
                  ${l.qty > 1 ? `<div class="tiny muted">${U.money(l.price)} each</div>` : ''}
                </div>
              </div>`).join('')}
            <div class="row mt-2">
              <button class="btn btn-ghost btn-sm" id="clear-cart">Clear cart</button>
              <a class="btn btn-ghost btn-sm" href="shop.html">← Continue shopping</a>
            </div>
          </div>

          <aside class="summary-card">
            <h3 class="mb-2">Order summary</h3>
            <div class="summary-row"><span>Subtotal (${SS.cart.count()} items)</span><b>${U.money(t.sub)}</b></div>
            <div class="summary-row"><span>Shipping</span><b>${t.shipping ? U.money(t.shipping) : 'Free'}</b></div>
            ${t.shipping
              ? `<p class="tiny muted">Add ${U.money(t.freeShipOver - t.sub)} more for free shipping.</p>`
              : `<p class="free-ship-note">✓ Free shipping applied</p>`}
            <div class="summary-row total"><span>Total</span><span>${U.money(t.total)}</span></div>
            <a class="btn btn-primary btn-block mt-2" href="checkout.html">Proceed to checkout</a>
            <p class="tiny muted mt-2 center">Demo store — payments are simulated.</p>
          </aside>
        </div>`;

            wire();
        };

        const wire = () => {
            document.querySelectorAll('[data-inc]').forEach(b => b.onclick = () => {
                SS.cart.setQty(b.dataset.inc, SS.cart.qty(b.dataset.inc) + 1);
                ui.refreshBadges();
                render();
            });
            document.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => {
                SS.cart.setQty(b.dataset.dec, SS.cart.qty(b.dataset.dec) - 1);
                ui.refreshBadges();
                render();
            });
            document.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => {
                SS.cart.remove(b.dataset.remove);
                ui.refreshBadges();
                ui.toast('Item removed');
                render();
            });
            document.getElementById('clear-cart').onclick = async () => {
                if (await ui.confirm('Clear all items from your cart?', {
                        okText: 'Clear cart',
                        danger: true
                    })) {
                    SS.cart.clear();
                    ui.refreshBadges();
                    render();
                }
            };
        };

        render();
    });
})();