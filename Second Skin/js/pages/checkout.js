(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;

        if (!SS.cart.detailed().length) return location.replace('cart.html');
        if (!SS.auth.current()) return location.replace('login.html?next=checkout.html');

        const user = SS.auth.current();
        const totals = SS.cart.totals();
        let addressId = user.addresses.find(a => a.default)?.id || user.addresses[0]?.id || null;
        let payMethod = 'upi';

        /* ---------- summary ---------- */
        const renderSummary = () => {
            document.getElementById('co-summary').innerHTML = `
        <h3 class="mb-2">Order summary</h3>
        <div class="mini-items">
          ${SS.cart.detailed().map(l => `
            <div class="mini-item">
              <span class="mi-media" style="background:linear-gradient(135deg,${l.gradient[0]},${l.gradient[1]})">${SS.img.tag(l, 'mi-img')}</span>
              <div style="flex:1">${U.esc(l.name)}<div class="tiny muted">× ${l.qty}${l.size !== 'One Size' ? ' · ' + U.esc(l.size) : ''}</div></div>
              <b>${U.money(l.lineTotal)}</b>
            </div>`).join('')}
        </div>
        <div class="summary-row mt-2"><span>Subtotal</span><b>${U.money(totals.sub)}</b></div>
        <div class="summary-row"><span>Shipping</span><b>${totals.shipping ? U.money(totals.shipping) : 'Free'}</b></div>
        <div class="summary-row total"><span>Total</span><span>${U.money(totals.total)}</span></div>
        <button class="btn btn-primary btn-lg btn-block mt-2" id="place-order">Pay ${U.money(totals.total)}</button>`;
            document.getElementById('place-order').onclick = placeOrder;
        };

        /* ---------- step 1: address ---------- */
        const renderAddresses = () => {
            const wrap = document.getElementById('co-address');
            wrap.innerHTML = `
        <h2><span class="step-num">1</span> Delivery address</h2>
        ${user.addresses.map(a => `
          <label class="address-option ${a.id === addressId ? 'selected' : ''}">
            <input type="radio" name="addr" value="${a.id}" ${a.id === addressId ? 'checked' : ''}>
            <div>
              <b>${U.esc(a.name)}</b>${a.default ? ' <span class="default-tag">Default</span>' : ''}<br>
              <span class="small muted">${U.esc(a.line1)}, ${U.esc(a.city)}, ${U.esc(a.state)} — ${U.esc(a.pincode)}</span><br>
              <span class="tiny muted">📱 ${U.esc(a.phone)}</span>
            </div>
          </label>`).join('')}
        <button type="button" class="btn btn-outline btn-sm" id="toggle-addr-form">＋ Add a new address</button>
        <form class="mt-2 ${user.addresses.length ? 'hidden' : ''}" id="addr-form" novalidate>
          ${ui.addressForm()}
          <button class="btn btn-dark btn-sm" type="submit">Save &amp; use this address</button>
        </form>`;

            wrap.querySelectorAll('input[name="addr"]').forEach(r => r.addEventListener('change', () => {
                addressId = r.value;
                wrap.querySelectorAll('.address-option').forEach(o => o.classList.toggle('selected', o.querySelector('input').checked));
            }));
            document.getElementById('toggle-addr-form').onclick = () => document.getElementById('addr-form').classList.toggle('hidden');
            document.getElementById('addr-form').onsubmit = e => {
                e.preventDefault();
                const data = ui.readAddressForm(e.target);
                if (!data) return ui.toast('Please fix the highlighted fields.', 'error');
                addressId = SS.auth.addAddress(data).id;
                ui.toast('Address saved', 'success');
                renderAddresses();
            };
        };

        /* ---------- step 2: payment ---------- */
        const BANKS = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra Bank', 'Punjab National Bank'];

        const renderPayment = () => {
            const tabs = [
                ['upi', 'UPI'],
                ['credit', 'Credit Card'],
                ['debit', 'Debit Card'],
                ['netbanking', 'Net Banking'],
                ['wallet', 'Wallet']
            ];
            document.getElementById('co-payment').innerHTML = `
        <h2><span class="step-num">2</span> Payment method</h2>
        <div class="pay-tabs">
          ${tabs.map(([v, l]) => `<button type="button" class="pay-tab ${payMethod === v ? 'active' : ''}" data-pay="${v}">${l}</button>`).join('')}
        </div>

        <div class="pay-panel ${payMethod === 'upi' ? 'active' : ''}" data-panel="upi">
          <div class="field">
            <label>UPI ID</label>
            <input id="upi-id" placeholder="yourname@okbank" autocomplete="off">
            <div class="error">Enter a valid UPI ID, e.g. name@okbank.</div>
          </div>
          <p class="tiny muted">A collect request will appear in your UPI app. (Simulated)</p>
        </div>

        <div class="pay-panel ${payMethod === 'credit' || payMethod === 'debit' ? 'active' : ''}" data-panel="card">
          <div class="field">
            <label>Card number</label>
            <input id="card-number" placeholder="1234 5678 9012 3456" maxlength="19" inputmode="numeric" autocomplete="off">
            <div class="error">This card number failed validation (Luhn check).</div>
          </div>
          <div class="field-row">
            <div class="field"><label>Expiry (MM/YY)</label><input id="card-expiry" placeholder="09/27" maxlength="5" inputmode="numeric"><div class="error">Invalid or expired date.</div></div>
            <div class="field"><label>CVV</label><input id="card-cvv" type="password" placeholder="•••" maxlength="4" inputmode="numeric" autocomplete="off"><div class="error">3–4 digits.</div></div>
          </div>
          <div class="field"><label>Name on card</label><input id="card-name" placeholder="As printed on the card"><div class="error">Name on card is required.</div></div>
        </div>

        <div class="pay-panel ${payMethod === 'netbanking' ? 'active' : ''}" data-panel="netbanking">
          <div class="field">
            <label>Choose your bank</label>
            <select id="nb-bank">
              <option value="">Select a bank…</option>
              ${BANKS.map(b => `<option value="${b}">${b}</option>`).join('')}
            </select>
            <div class="error">Please select your bank.</div>
          </div>
          <p class="tiny muted">You'll be taken to your bank's page to authorise. (Simulated)</p>
        </div>

        <div class="pay-panel ${payMethod === 'wallet' ? 'active' : ''}" data-panel="wallet">
          <label class="address-option">
            <input type="radio" checked disabled>
            <div><b>Second Skin Wallet</b><div class="small muted">Available balance: ${U.money(user.wallet)}</div></div>
          </label>
          ${user.wallet < totals.total ? `<p class="tiny" style="color: var(--danger)">Balance too low for this order — choose another method.</p>` : ''}
        </div>

        <p class="tiny muted mt-2">🔒 Demo store: no real charge is made. Card details are validated in-browser (Luhn + expiry) and only the masked number is stored.</p>`;

            const showPanel = () => {
                document.querySelectorAll('.pay-tab').forEach(t => t.classList.toggle('active', t.dataset.pay === payMethod));
                document.querySelectorAll('.pay-panel').forEach(pn => pn.classList.toggle('active',
                    pn.dataset.panel === payMethod ||
                    (pn.dataset.panel === 'card' && (payMethod === 'credit' || payMethod === 'debit'))));
            };
            document.querySelectorAll('.pay-tab').forEach(t => t.onclick = () => {
                payMethod = t.dataset.pay;
                showPanel();
            });

            const num = document.getElementById('card-number');
            num.addEventListener('input', () => {
                num.value = U.digits(num.value).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
            });
            const exp = document.getElementById('card-expiry');
            exp.addEventListener('input', () => {
                let v = U.digits(exp.value).slice(0, 4);
                if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
                exp.value = v;
            });
        };

        const collectPayment = () => {
            document.querySelectorAll('#co-payment .field').forEach(f => f.classList.remove('invalid'));

            if (payMethod === 'upi') {
                const v = document.getElementById('upi-id').value.trim();
                if (!U.isUPI(v)) {
                    document.getElementById('upi-id').closest('.field').classList.add('invalid');
                    ui.toast('Enter a valid UPI ID.', 'error');
                    return null;
                }
                return {
                    method: 'UPI',
                    label: U.maskUPI(v)
                };
            }

            if (payMethod === 'credit' || payMethod === 'debit') {
                const num = document.getElementById('card-number');
                const exp = document.getElementById('card-expiry');
                const cvv = document.getElementById('card-cvv');
                const name = document.getElementById('card-name');
                let ok = true;
                const bad = el => {
                    el.closest('.field').classList.add('invalid');
                    ok = false;
                };
                if (!U.luhn(num.value)) bad(num);
                if (!U.isExpiry(exp.value)) bad(exp);
                if (!U.isCVV(cvv.value)) bad(cvv);
                if (name.value.trim().length < 2) bad(name);
                if (!ok) {
                    ui.toast('Please check your card details.', 'error');
                    return null;
                }
                return {
                    method: payMethod === 'credit' ? 'Credit Card' : 'Debit Card',
                    label: U.maskCard(num.value)
                };
            }

            if (payMethod === 'netbanking') {
                const sel = document.getElementById('nb-bank');
                if (!sel.value) {
                    sel.closest('.field').classList.add('invalid');
                    ui.toast('Select your bank.', 'error');
                    return null;
                }
                return {
                    method: 'Net Banking',
                    label: sel.value
                };
            }

            if (user.wallet < totals.total) {
                ui.toast('Wallet balance is too low.', 'error');
                return null;
            }
            return {
                method: 'Wallet',
                label: 'Second Skin Wallet'
            };
        };

        /* ---------- place the order ---------- */
        const placeOrder = async () => {
            const address = user.addresses.find(a => a.id === addressId);
            if (!address) {
                ui.toast('Please add a delivery address.', 'error');
                document.getElementById('addr-form')?.classList.remove('hidden');
                return;
            }
            const payment = collectPayment();
            if (!payment) return;

            const btn = document.getElementById('place-order');
            btn.disabled = true;
            btn.textContent = 'Processing payment…';
            await new Promise(r => setTimeout(r, 1200));

            if (payment.method === 'Wallet') user.wallet -= totals.total;

            const order = {
                id: U.uid('SS').toUpperCase(),
                userId: user.id,
                items: SS.cart.detailed().map(l => ({
                    id: l.id,
                    name: l.name,
                    emoji: l.emoji,
                    gradient: l.gradient,
                    price: l.price,
                    qty: l.qty,
                    size: l.size,
                    color: l.color
                })),
                address,
                payment,
                totals: {
                    sub: totals.sub,
                    shipping: totals.shipping,
                    total: totals.total
                },
                placedAt: Date.now(),
                cancelled: false
            };
            SS.store.get().orders.push(order);
            SS.cart.clear();
            SS.store.save();
            location.href = `orders.html?placed=${order.id}`;
        };

        renderAddresses();
        renderPayment();
        renderSummary();
    });
})();