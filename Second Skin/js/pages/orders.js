(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;
        if (!SS.auth.current()) return location.replace('login.html?next=orders.html');
        const user = SS.auth.current();

        const STAGES = [
            ['Order placed', 0],
            ['Order confirmed', 1],
            ['Packed at warehouse', 2],
            ['Shipped', 4],
            ['Out for delivery', 8],
            ['Delivered', 15]
        ];
        const CANCEL_BEFORE = 3;

        const myOrders = () => SS.store.get().orders.filter(o => o.userId === user.id).sort((a, b) => b.placedAt - a.placedAt);

        const stageOf = o => {
            const mins = (Date.now() - o.placedAt) / 60000;
            let s = 0;
            STAGES.forEach(([, at], i) => {
                if (mins >= at) s = i;
            });
            return s;
        };

        const pill = o => {
            if (o.cancelled) return '<span class="status-pill cancelled">Cancelled</span>';
            const s = stageOf(o);
            return `<span class="status-pill ${s >= 5 ? 'delivered' : s >= 3 ? 'transit' : 'placed'}">${STAGES[s][0]}</span>`;
        };

        const refundNote = o => {
            const done = (Date.now() - o.cancelledAt) / 60000 >= 2;
            return done ?
                `<p class="tiny mt-1" style="color: var(--success)">✓ Refund of ${U.money(o.totals.total)} processed to the original payment method.</p>` :
                `<p class="tiny mt-1 muted">Refund of ${U.money(o.totals.total)} initiated — will reflect shortly (demo: ~2 min).</p>`;
        };

        const orderCard = o => `
      <div class="order-card">
        <div class="order-head">
          <div>
            <b>${o.id}</b> · ${U.dateFmt(o.placedAt)}
            <div class="tiny muted">${o.items.reduce((n, i) => n + i.qty, 0)} items · ${U.esc(o.payment.method)} (${U.esc(o.payment.label)})</div>
          </div>
          <div class="row">${pill(o)}<b>${U.money(o.totals.total)}</b></div>
        </div>
        <div class="between">
          <div class="order-items-emoji">
            ${o.items.slice(0, 5).map(i => `<span class="oi" title="${U.esc(i.name)}">${i.emoji}</span>`).join('')}
            ${o.items.length > 5 ? `<span class="oi more">+${o.items.length - 5}</span>` : ''}
          </div>
          <div class="row">
            <button class="btn btn-outline btn-sm" data-view="${o.id}">View details</button>
            ${!o.cancelled && stageOf(o) < CANCEL_BEFORE ? `<button class="btn btn-ghost btn-sm" data-cancel="${o.id}">Cancel order</button>` : ''}
          </div>
        </div>
        ${o.cancelled ? refundNote(o) : ''}
      </div>`;

        const tlStep = (i, label, o, state) => {
            const at = o.placedAt + STAGES[i][1] * 60000;
            const time = state ? `${U.dateFmt(at)}, ${U.timeFmt(at)}` : `Expected ${U.dateFmt(at)}, ${U.timeFmt(at)}`;
            return `
        <div class="tl-step ${state}">
          <div class="tl-dot-col"><span class="tl-dot"></span>${i < STAGES.length - 1 ? '<span class="tl-line"></span>' : ''}</div>
          <div class="tl-body"><div class="tl-title">${label}</div><div class="tl-time">${time}</div></div>
        </div>`;
        };

        const orderModal = o => {
            const s = stageOf(o);
            const timeline = o.cancelled ?
                STAGES.slice(0, s + 1).map(([l], i) => tlStep(i, l, o, 'done')).join('') +
                `<div class="tl-step cancelled">
             <div class="tl-dot-col"><span class="tl-dot"></span></div>
             <div class="tl-body"><div class="tl-title" style="color: var(--danger)">Order cancelled</div>
               <div class="tl-time">${U.dateFmt(o.cancelledAt)}, ${U.timeFmt(o.cancelledAt)}</div></div>
           </div>` :
                STAGES.map(([l], i) => tlStep(i, l, o, i < s || s === STAGES.length - 1 ? 'done' : i === s ? 'current' : '')).join('');

            ui.modal.show(`
        <h3>Order ${o.id}</h3>
        <p class="tiny muted mb-2">Placed ${U.dateFmt(o.placedAt)} · ${U.timeFmt(o.placedAt)}</p>
        <div class="mini-items">
          ${o.items.map(i => `
            <div class="mini-item">
              <span class="mi-media" style="background:linear-gradient(135deg,${i.gradient[0]},${i.gradient[1]})">${SS.img.tag(i, 'mi-img')}</span>
              <div style="flex:1">${U.esc(i.name)}<div class="tiny muted">× ${i.qty}${i.size !== 'One Size' ? ' · Size ' + U.esc(i.size) : ''}</div></div>
              <b>${U.money(i.price * i.qty)}</b>
            </div>`).join('')}
        </div>
        <div class="summary-row mt-2"><span>Subtotal</span><b>${U.money(o.totals.sub)}</b></div>
        <div class="summary-row"><span>Shipping</span><b>${o.totals.shipping ? U.money(o.totals.shipping) : 'Free'}</b></div>
        <div class="summary-row total"><span>Total</span><span>${U.money(o.totals.total)}</span></div>
        <h4 class="mt-3 mb-1">Shipment tracking</h4>
        <div class="timeline">${timeline}</div>
        <p class="tiny muted">Demo tracking — stages advance in minutes, not days.</p>
        <h4 class="mt-3 mb-1">Delivery address</h4>
        <p class="small muted">${U.esc(o.address.name)} · 📱 ${U.esc(o.address.phone)}<br>
          ${U.esc(o.address.line1)}, ${U.esc(o.address.city)}, ${U.esc(o.address.state)} — ${U.esc(o.address.pincode)}</p>
        <h4 class="mt-3 mb-1">Payment</h4>
        <p class="small muted">${U.esc(o.payment.method)} — ${U.esc(o.payment.label)}</p>`);
        };

        let banner = null;
        const placedId = U.qs('placed');
        if (placedId) {
            const o = myOrders().find(x => x.id === placedId);
            if (o) banner = `🎉 Order <b>${o.id}</b> placed successfully — ${U.money(o.totals.total)} paid via ${U.esc(o.payment.method)}.`;
        }

        const render = () => {
            const root = document.getElementById('orders-root');
            const orders = myOrders();

            if (!orders.length) {
                root.innerHTML = `
          <div class="empty"><div class="big">📦</div><h3>No orders yet</h3>
            <p class="muted">When you place an order it shows up here with live tracking.</p>
            <a class="btn btn-primary mt-2" href="shop.html">Browse the store</a></div>`;
                return;
            }

            root.innerHTML = `
        ${banner ? `<div class="success-banner mb-3">${banner}</div>` : ''}
        <h1 class="mb-3">My orders</h1>
        ${orders.map(orderCard).join('')}`;

            document.querySelectorAll('[data-view]').forEach(b => b.onclick = () =>
                orderModal(myOrders().find(o => o.id === b.dataset.view)));

            document.querySelectorAll('[data-cancel]').forEach(b => b.onclick = async () => {
                const o = myOrders().find(x => x.id === b.dataset.cancel);
                const ok = await ui.confirm(
                    `Cancel order ${o.id}? A refund of ${U.money(o.totals.total)} will be initiated.`, {
                        okText: 'Cancel order',
                        danger: true
                    });
                if (!ok) return;
                o.cancelled = true;
                o.cancelledAt = Date.now();
                SS.store.save();
                ui.toast('Order cancelled — refund initiated.', 'success');
                render();
            });
        };

        render();
        banner = null;
        if (placedId) {
            try {
                history.replaceState(null, '', 'orders.html');
            } catch (e) {
                /* harmless on file:// */ }
        }
        setInterval(render, 30000);
    });
})();