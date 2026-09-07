(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const U = SS.utils,
            ui = SS.ui;
        const form = document.getElementById('login-form');

        form.addEventListener('submit', e => {
            e.preventDefault();
            try {
                const user = SS.auth.login(form.elements.email.value, form.elements.password.value);
                ui.toast(`Welcome back, ${user.name.split(' ')[0]}!`, 'success');
                const next = U.qs('next');
                location.href = next && next.endsWith('.html') ? next : 'index.html';
            } catch (err) {
                ui.toast(err.message, 'error');
            }
        });
    });
})();