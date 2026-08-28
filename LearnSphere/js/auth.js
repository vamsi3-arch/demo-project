/* ============================================
   AUTHENTICATION MODULE
   ============================================ */

const Auth = {
  init() {
    this.bindLogin();
    this.bindRegister();
    this.bindPasswordToggles();
    this.checkAuthPages();
  },

  // 登录表单验证与提交
  bindLogin() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.clearErrors(form);

      const email = form.querySelector('[name="email"]');
      const password = form.querySelector('[name="password"]');
      const remember = form.querySelector('[name="remember"]');
      let valid = true;

      if (!this.validateEmail(email.value)) {
        this.showError(email, 'Please enter a valid email address');
        valid = false;
      }

      if (password.value.length < 6) {
        this.showError(password, 'Password must be at least 6 characters');
        valid = false;
      }

      if (valid) {
        const result = Storage.login(email.value, password.value);
        if (result.success) {
          Toast.show('Welcome back!', 'You have been logged in successfully.', 'success');
          setTimeout(() => window.location.href = 'dashboard.html', 1000);
        } else {
          Toast.show('Login Failed', result.message, 'error');
        }
      }
    });
  },

  // 注册表单验证与提交
  bindRegister() {
    const form = document.getElementById('register-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.clearErrors(form);

      const name = form.querySelector('[name="name"]');
      const email = form.querySelector('[name="email"]');
      const password = form.querySelector('[name="password"]');
      const confirmPassword = form.querySelector('[name="confirm-password"]');
      let valid = true;

      if (name.value.trim().length < 2) {
        this.showError(name, 'Name must be at least 2 characters');
        valid = false;
      }

      if (!this.validateEmail(email.value)) {
        this.showError(email, 'Please enter a valid email address');
        valid = false;
      }

      if (password.value.length < 6) {
        this.showError(password, 'Password must be at least 6 characters');
        valid = false;
      }

      if (password.value !== confirmPassword.value) {
        this.showError(confirmPassword, 'Passwords do not match');
        valid = false;
      }

      if (valid) {
        const result = Storage.register({
          name: name.value.trim(),
          email: email.value.trim(),
          password: password.value,
          avatar: `https://picsum.photos/seed/${Date.now()}/200/200.jpg`,
          role: 'Student',
          location: '',
          bio: ''
        });

        if (result.success) {
          Toast.show('Account Created', 'Please login with your credentials.', 'success');
          setTimeout(() => window.location.href = 'login.html', 1200);
        } else {
          Toast.show('Registration Failed', result.message, 'error');
        }
      }
    });
  },

  // 密码显示/隐藏切换
  bindPasswordToggles() {
    document.querySelectorAll('.toggle-password').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = btn.parentElement.querySelector('input');
        if (input.type === 'password') {
          input.type = 'text';
          btn.innerHTML = '&#9673;'; // 隐藏图标
        } else {
          input.type = 'password';
          btn.innerHTML = '&#9678;'; // 显示图标
        }
      });
    });
  },

  // 检查认证页面的重定向逻辑
  checkAuthPages() {
    const isAuthPage = document.querySelector('.auth-page');
    if (!isAuthPage) return;

    // 如果已登录，重定向到 dashboard
    if (Storage.isLoggedIn()) {
      window.location.href = 'dashboard.html';
    }
  },

  // 显示表单错误
  showError(input, message) {
    input.classList.add('error');
    const errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.style.display = 'block';
    }
  },

  // 清除所有错误
  clearErrors(form) {
    form.querySelectorAll('.form-input').forEach(input => input.classList.remove('error'));
    form.querySelectorAll('.form-error').forEach(el => el.style.display = 'none');
  },

  // 邮箱验证
  validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
};

document.addEventListener('DOMContentLoaded', () => Auth.init());