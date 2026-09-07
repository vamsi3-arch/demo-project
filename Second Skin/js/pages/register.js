(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;
        const form = document.getElementById('register-form');

        form.addEventListener('submit', e => {
            e.preventDefault();
            const d = Object.fromEntries(new FormData(form));
            if (d.password !== d.confirm) return ui.toast('Passwords do not match.', 'error');
            try {
                SS.auth.register(d);
                ui.toast('Account created — welcome to Second Skin!', 'success');
                const next = U.qs('next');
                location.href = next && next.endsWith('.html') ? next : 'index.html';
            } catch (err) {
                ui.toast(err.message, 'error');
            }
        });
    });
})();