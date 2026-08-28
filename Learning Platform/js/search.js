/* ============================================
   SEARCH.JS - Search Functionality for Navbar & Hero
   ============================================ */

const Search = {
    /**
     * Initialize search functionality
     */
    init() {
        this.initHeroSearch();
        this.initNavSearch();
    },

    /**
     * Initialize hero section search bar
     */
    initHeroSearch() {
        const heroForm = document.getElementById('heroSearchForm');
        const heroInput = document.getElementById('heroSearch');

        if (heroForm && heroInput) {
            heroForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const query = heroInput.value.trim();
                if (query) {
                    window.location.href = `courses.html?search=${encodeURIComponent(query)}`;
                }
            });

            // Live suggestions
            let debounceTimer;
            heroInput.addEventListener('input', () => {
                clearTimeout(debounceTimer);
                debounceTimer = setTimeout(() => {
                    this.showSuggestions(heroInput, 'heroSuggestions');
                }, 300);
            });

            // Close suggestions on outside click
            document.addEventListener('click', (e) => {
                const sugBox = document.getElementById('heroSuggestions');
                if (sugBox && !heroForm.contains(e.target)) {
                    sugBox.style.display = 'none';
                }
            });
        }
    },

    /**
     * Initialize navbar search (already handled in app.js, but add suggestions)
     */
    initNavSearch() {
        const navInput = document.getElementById('navSearch');
        if (!navInput) return;

        let debounceTimer;
        navInput.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                this.showSuggestions(navInput, 'navSuggestions');
            }, 300);
        });

        document.addEventListener('click', (e) => {
            const sugBox = document.getElementById('navSuggestions');
            if (sugBox && !e.target.closest('.navbar-search')) {
                sugBox.style.display = 'none';
            }
        });
    },

    /**
     * Show search suggestions dropdown
     */
    showSuggestions(input, suggestionsId) {
        const sugBox = document.getElementById(suggestionsId);
        if (!sugBox) return;

        const query = input.value.trim().toLowerCase();
        if (query.length < 2) {
            sugBox.style.display = 'none';
            return;
        }

        const courses = App.getAllCourses();
        const matches = courses.filter(c =>
            c.title.toLowerCase().includes(query) ||
            c.instructor.toLowerCase().includes(query) ||
            c.category.toLowerCase().includes(query)
        ).slice(0, 5);

        if (matches.length === 0) {
            sugBox.innerHTML = '<div class="suggestion-item" style="color:var(--text-tertiary);cursor:default;">No courses found</div>';
            sugBox.style.display = 'block';
            return;
        }

        sugBox.innerHTML = matches.map(c => `
            <a href="course-details.html?id=${c.id}" class="suggestion-item">
                <img src="${c.image}" alt="" style="width:40px;height:30px;border-radius:4px;object-fit:cover;">
                <div class="suggestion-info">
                    <strong>${App.escapeHtml(c.title)}</strong>
                    <span>${App.escapeHtml(c.instructor)} · ${c.category}</span>
                </div>
            </a>
        `).join('') + `
            <a href="courses.html?search=${encodeURIComponent(query)}" class="suggestion-item suggestion-view-all">
                View all results for "${App.escapeHtml(query)}" →
            </a>
        `;

        sugBox.style.display = 'block';
    }
};

// Add suggestion dropdown styles dynamically
(function injectSuggestionStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .navbar-search, .hero-search { position: relative; }
        .suggestions-dropdown {
            position: absolute;
            top: calc(100% + 6px);
            left: 0;
            right: 0;
            background-color: var(--bg-dropdown);
            border: 1px solid var(--border-color);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xl);
            max-height: 340px;
            overflow-y: auto;
            z-index: 1100;
            display: none;
        }
        .hero-search .suggestions-dropdown {
            left: -10px;
            right: -10px;
        }
        .suggestion-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 14px;
            color: var(--text-primary);
            text-decoration: none;
            transition: background-color 0.2s;
            font-size: 0.875rem;
        }
        .suggestion-item:hover {
            background-color: var(--bg-tertiary);
        }
        .suggestion-info {
            flex: 1;
            min-width: 0;
        }
        .suggestion-info strong {
            display: block;
            font-size: 0.875rem;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .suggestion-info span {
            font-size: 0.75rem;
            color: var(--text-tertiary);
        }
        .suggestion-view-all {
            justify-content: center;
            color: var(--primary);
            font-weight: 600;
            border-top: 1px solid var(--border-color);
            margin-top: 4px;
            padding-top: 12px;
        }
    `;
    document.head.appendChild(style);
})();

document.addEventListener('DOMContentLoaded', () => {
    Search.init();
});