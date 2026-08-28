/* ============================================
   SEARCH MODULE
   ============================================ */

const Search = {
  input: null,
  suggestions: null,
  timeout: null,

  init() {
    this.input = document.querySelector('.search-input');
    this.suggestions = document.querySelector('.search-suggestions');
    if (!this.input) return;

    this.bindEvents();
  },

  bindEvents() {
    // 实时搜索
    this.input.addEventListener('input', (e) => {
      clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        this.handleSearch(e.target.value.trim());
      }, 200);
    });

    // 点击外部关闭建议
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrapper')) {
        this.hideSuggestions();
      }
    });

    // 聚焦时如果有内容就显示建议
    this.input.addEventListener('focus', () => {
      if (this.input.value.trim()) {
        this.handleSearch(this.input.value.trim());
      }
    });

    // 键盘导航
    this.input.addEventListener('keydown', (e) => {
      const items = this.suggestions?.querySelectorAll('.search-suggestion-item');
      if (!items || !items.length) return;

      const active = this.suggestions.querySelector('.search-suggestion-item.active');
      let idx = active ? Array.from(items).indexOf(active) : -1;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        idx = (idx + 1) % items.length;
        items.forEach(i => i.classList.remove('active'));
        items[idx].classList.add('active');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        idx = idx <= 0 ? items.length - 1 : idx - 1;
        items.forEach(i => i.classList.remove('active'));
        items[idx].classList.add('active');
      } else if (e.key === 'Enter' && active) {
        e.preventDefault();
        active.click();
      } else if (e.key === 'Escape') {
        this.hideSuggestions();
      }
    });
  },

  handleSearch(query) {
    if (!query || query.length < 2) {
      this.hideSuggestions();
      return;
    }

    const results = (typeof CoursesData !== 'undefined' ? CoursesData : []).filter(course =>
      course.title.toLowerCase().includes(query.toLowerCase()) ||
      course.category.toLowerCase().includes(query.toLowerCase()) ||
      course.instructor.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 6);

    if (results.length === 0) {
      this.suggestions.innerHTML = `
        <div style="padding: 20px; text-align: center; color: var(--text-tertiary); font-size: 0.9rem;">
          No courses found for "${query}"
        </div>`;
      this.showSuggestions();
      return;
    }

    this.suggestions.innerHTML = results.map(course => `
      <a href="course-details.html?id=${course.id}" class="search-suggestion-item">
        <img src="${course.image}" alt="${course.title}" loading="lazy">
        <div>
          <div class="sug-title">${this.highlightMatch(course.title, query)}</div>
          <div class="sug-cat">${course.category} · ${course.instructor}</div>
        </div>
      </a>
    `).join('');

    this.showSuggestions();
  },

  highlightMatch(text, query) {
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<strong style="color: var(--primary-500)">$1</strong>');
  },

  showSuggestions() {
    if (this.suggestions) {
      this.suggestions.classList.add('active');
    }
  },

  hideSuggestions() {
    if (this.suggestions) {
      this.suggestions.classList.remove('active');
    }
  }
};

document.addEventListener('DOMContentLoaded', () => Search.init());