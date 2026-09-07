(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;
        if (!SS.auth.current()) return location.replace('login.html?next=profile.html');

        const user = SS.auth.current();
        let panel = 'profile';
        const root = document.getElementById('profile-root');

        const renderShell = () => {
            const orders = SS.store.get().orders.filter(o => o.userId === user.id);
            root.innerHTML = `
        <div class="profile-layout">
          <nav class="profile-nav">
            <button data-panel="profile" class="${panel === 'profile' ? 'active' : ''}">👤 Profile</button>
            <button data-panel="addresses" class="${panel === 'addresses' ? 'active' : ''}">📍 Addresses</button>
          </nav>
          <div>
            <div class="stat-row">
              <div class="panel-card"><span class="stat-num">${orders.length}</span><span class="tiny muted">Orders placed</span></div>
              <div class="panel-card"><span class="stat-num">${SS.wish.count()}</span><span class="tiny muted">Wishlist items</span></div>
              <div class="panel-card"><span class="stat-num">${user.role === 'seller' ? 'Seller' : 'Customer'}</span><span class="tiny muted">Account type</span></div>
            </div>
            <div class="panel ${panel === 'profile' ? 'active' : ''}" id="panel-profile"></div>
            <div class="panel ${panel === 'addresses' ? 'active' : ''}" id="panel-addresses"></div>
          </div>
        </div>`;
            root.querySelectorAll('.profile-nav button').forEach(b => b.onclick = () => {
                panel = b.dataset.panel;
                renderShell();
            });
            renderProfile();
            renderAddresses();
        };

        const renderProfile = () => {
            document.getElementById('panel-profile').innerHTML = `
        <div class="panel-card">
          <h3>Profile details</h3>
          <form id="profile-form" class="mt-2" novalidate>
            <div class="field-row">
              <div class="field"><label>Full name</label><input name="name" value="${U.esc(user.name)}"></div>
              <div class="field"><label>Mobile number</label><input name="phone" value="${U.esc(user.phone)}" maxlength="10" inputmode="numeric"></div>
            </div>
            <div class="field">
              <label>Email</label>
              <input value="${U.esc(user.email)}" disabled>
              <p class="tiny muted mt-1">Email can't be changed in this demo.</p>
            </div>
            <div class="row">
              <button class="btn btn-primary">Save changes</button>
              <button type="button" class="btn btn-ghost" id="logout">Log out</button>
            </div>
          </form>
        </div>`;

            document.getElementById('profile-form').onsubmit = e => {
                e.preventDefault();
                const name = e.target.elements.name.value.trim();
                const phone = e.target.elements.phone.value.trim();
                if (name.length < 2) return ui.toast('Name looks too short.', 'error');
                if (phone && !U.isPhone(phone)) return ui.toast('Enter a valid 10-digit mobile number.', 'error');
                SS.auth.update({
                    name,
                    phone
                });
                ui.toast('Profile updated', 'success');
            };
            document.getElementById('logout').onclick = () => SS.auth.logout();
        };

        const renderAddresses = () => {
            document.getElementById('panel-addresses').innerHTML = `
        <div class="panel-card">
          <h3>Saved addresses</h3>
          <div class="mt-2">
            ${user.addresses.length ? user.addresses.map(a => `
              <div class="address-card mb-2">
                <div class="between">
                  <b>${U.esc(a.name)} ${a.default ? '<span class="default-tag">Default</span>' : ''}</b>
                  <div class="row">
                    ${!a.default ? `<button class="btn btn-ghost btn-sm" data-def="${a.id}">Make default</button>` : ''}
                    <button class="btn btn-ghost btn-sm" data-del="${a.id}" style="color: var(--danger)">Delete</button>
                  </div>
                </div>
                <div class="small muted mt-1">${U.esc(a.line1)}, ${U.esc(a.city)}, ${U.esc(a.state)} — ${U.esc(a.pincode)} · 📱 ${U.esc(a.phone)}</div>
              </div>`).join('') : '<p class="muted">No saved addresses yet.</p>'}
          </div>
          <form id="addr-form" class="mt-3" novalidate>
            ${ui.addressForm()}
            <button class="btn btn-dark btn-sm" type="submit">＋ Add address</button>
          </form>
        </div>`;

            document.querySelectorAll('#panel-addresses [data-def]').forEach(b => b.onclick = () => {
                SS.auth.setDefault(b.dataset.def);
                ui.toast('Default address updated', 'success');
                renderShell();
            });
            document.querySelectorAll('#panel-addresses [data-del]').forEach(b => b.onclick = () => {
                SS.auth.removeAddress(b.dataset.del);
                ui.toast('Address deleted');
                renderShell();
            });
            document.getElementById('addr-form').onsubmit = e => {
                e.preventDefault();
                const data = ui.readAddressForm(e.target);
                if (!data) return ui.toast('Please fix the highlighted fields.', 'error');
                SS.auth.addAddress(data);
                ui.toast('Address saved', 'success');
                renderShell();
            };
        };

        renderShell();
    });
})();