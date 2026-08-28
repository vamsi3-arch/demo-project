/* ============================================
   THEME SWITCHER MODULE
   ============================================ */

const Theme = {
  current: 'light',

  init() {
    this.current = Storage.getTheme();
    this.apply();
    this.bindEvents();
  },

  apply() {
    document.documentElement.setAttribute('data-theme', this.current);
    this.updateIcons();
  },

  toggle() {
    this.current = this.current === 'light' ? 'dark' : 'light';
    Storage.setTheme(this.current);
    this.apply();
  },

  updateIcons() {
    // 更新所有主题切换按钮的图标
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      if (this.current === 'dark') {
        btn.innerHTML = '&#9728;'; // 太阳图标
        btn.setAttribute('aria-label', 'Switch to light mode');
      } else {
        btn.innerHTML = '&#9790;'; // 月亮图标
        btn.setAttribute('aria-label', 'Switch to dark mode');
      }
    });
  },

  bindEvents() {
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', () => this.toggle());
    });
  }
};

// 在 DOM 就绪时初始化
document.addEventListener('DOMContentLoaded', () => Theme.init());