/* ============================================
   COURSES.JS - Course Listing & Rendering Logic
   ============================================ */

const Courses = {
    filters: {
        search: '',
        category: '',
        difficulty: '',
        rating: 0,
        sort: 'default'
    },

    /**
     * Initialize courses page
     */
    init() {
        this.readUrlParams();
        this.initFilters();
        this.initSort();
        this.initMobileFilter();
        this.renderCourses();
    },

    /**
     * Read URL search params
     */
    readUrlParams() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('search')) {
            this.filters.search = params.get('search');
            const searchInput = document.getElementById('coursesSearch');
            if (searchInput) searchInput.value = this.filters.search;
        }
        if (params.get('category')) {
            this.filters.category = params.get('category');
        }
    },

    /**
     * Initialize filter controls
     */
    initFilters() {
        // Search input
        const searchInput = document.getElementById('coursesSearch');
        if (searchInput) {
            let debounceTimer;
            searchInput.addEventListener('input', () => {
                clearTimeout(debounceTimer);
                debounceTimer = setTimeout(() => {
                    this.filters.search = searchInput.value.trim().toLowerCase();
                    this.renderCourses();
                }, 300);
            });
        }

        // Category filters
        document.querySelectorAll('.filter-category').forEach(cb => {
            if (this.filters.category && cb.value === this.filters.category) {
                cb.checked = true;
            }
            cb.addEventListener('change', () => {
                this.filters.category = cb.checked ? cb.value : '';
                this.renderCourses();
                this.renderActiveFilters();
            });
        });

        // Difficulty filters
        document.querySelectorAll('.filter-difficulty').forEach(cb => {
            cb.addEventListener('change', () => {
                // Radio behavior: uncheck others
                document.querySelectorAll('.filter-difficulty').forEach(other => {
                    if (other !== cb) other.checked = false;
                });
                this.filters.difficulty = cb.checked ? cb.value : '';
                this.renderCourses();
                this.renderActiveFilters();
            });
        });

        // Rating filter
        document.querySelectorAll('.filter-rating').forEach(cb => {
            cb.addEventListener('change', () => {
                document.querySelectorAll('.filter-rating').forEach(other => {
                    if (other !== cb) other.checked = false;
                });
                this.filters.rating = cb.checked ? parseFloat(cb.value) : 0;
                this.renderCourses();
                this.renderActiveFilters();
            });
        });

        // Clear all filters
        const clearBtn = document.getElementById('clearFilters');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clearAllFilters());
        }
    },

    /**
     * Initialize sort control
     */
    initSort() {
        const sortSelect = document.getElementById('coursesSort');
        if (sortSelect) {
            sortSelect.addEventListener('change', () => {
                this.filters.sort = sortSelect.value;
                this.renderCourses();
            });
        }
    },

    /**
     * Initialize mobile filter toggle
     */
    initMobileFilter() {
        const toggleBtn = document.getElementById('mobileFilterToggle');
        const filtersPanel = document.querySelector('.courses-filters');
        const overlay = document.getElementById('filterOverlay');

        if (toggleBtn && filtersPanel) {
            toggleBtn.addEventListener('click', () => {
                filtersPanel.classList.toggle('open');
                if (overlay) overlay.classList.toggle('open');
            });
        }

        if (overlay) {
            overlay.addEventListener('click', () => {
                filtersPanel.classList.remove('open');
                overlay.classList.remove('open');
            });
        }
    },

    /**
     * Clear all filters
     */
    clearAllFilters() {
        this.filters = { search: '', category: '', difficulty: '', rating: 0, sort: 'default' };

        const searchInput = document.getElementById('coursesSearch');
        if (searchInput) searchInput.value = '';

        document.querySelectorAll('.filter-category, .filter-difficulty, .filter-rating').forEach(cb => {
            cb.checked = false;
        });

        const sortSelect = document.getElementById('coursesSort');
        if (sortSelect) sortSelect.value = 'default';

        this.renderCourses();
        this.renderActiveFilters();
    },

    /**
     * Render active filter tags
     */
    renderActiveFilters() {
        const container = document.getElementById('activeFilters');
        if (!container) return;

        let tags = [];

        if (this.filters.search) {
            tags.push({ label: `Search: "${this.filters.search}"`, filter: 'search' });
        }
        if (this.filters.category) {
            tags.push({ label: `Category: ${this.filters.category}`, filter: 'category' });
        }
        if (this.filters.difficulty) {
            tags.push({ label: `Difficulty: ${this.filters.difficulty}`, filter: 'difficulty' });
        }
        if (this.filters.rating) {
            tags.push({ label: `Rating: ${this.filters.rating}+ stars`, filter: 'rating' });
        }

        if (tags.length === 0) {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = tags.map(tag => `
            <span class="active-filter-tag">
                ${App.escapeHtml(tag.label)}
                <button onclick="Courses.removeFilter('${tag.filter}')" aria-label="Remove filter">&times;</button>
            </span>
        `).join('');
    },

    /**
     * Remove a specific filter
     */
    removeFilter(filterName) {
        this.filters[filterName] = filterName === 'rating' ? 0 : '';

        if (filterName === 'search') {
            const searchInput = document.getElementById('coursesSearch');
            if (searchInput) searchInput.value = '';
        }

        document.querySelectorAll(`.filter-${filterName}`).forEach(cb => {
            cb.checked = false;
        });

        this.renderCourses();
        this.renderActiveFilters();
    },

    /**
     * Get filtered and sorted courses
     */
    getFilteredCourses() {
        let courses = App.getAllCourses();

        // Search filter
        if (this.filters.search) {
            const q = this.filters.search;
            courses = courses.filter(c =>
                c.title.toLowerCase().includes(q) ||
                c.instructor.toLowerCase().includes(q) ||
                c.category.toLowerCase().includes(q) ||
                (c.description && c.description.toLowerCase().includes(q))
            );
        }

        // Category filter
        if (this.filters.category) {
            courses = courses.filter(c => c.category === this.filters.category);
        }

        // Difficulty filter
        if (this.filters.difficulty) {
            courses = courses.filter(c => c.difficulty === this.filters.difficulty);
        }

        // Rating filter
        if (this.filters.rating) {
            courses = courses.filter(c => c.rating >= this.filters.rating);
        }

        // Sorting
        switch (this.filters.sort) {
            case 'rating-desc':
                courses.sort((a, b) => b.rating - a.rating);
                break;
            case 'name-asc':
                courses.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'name-desc':
                courses.sort((a, b) => b.title.localeCompare(a.title));
                break;
            case 'duration-asc':
                courses.sort((a, b) => this.parseDuration(a.duration) - this.parseDuration(b.duration));
                break;
            case 'duration-desc':
                courses.sort((a, b) => this.parseDuration(b.duration) - this.parseDuration(a.duration));
                break;
            default:
                break;
        }

        return courses;
    },

    /**
     * Parse duration string to hours (number)
     */
    parseDuration(durationStr) {
        if (!durationStr) return 0;
        const match = durationStr.match(/(\d+)/);
        return match ? parseInt(match[1]) : 0;
    },

    /**
     * Render courses grid
     */
    renderCourses() {
        const grid = document.getElementById('coursesGrid');
        const countEl = document.getElementById('coursesCount');
        if (!grid) return;

        const courses = this.getFilteredCourses();

        if (countEl) {
            countEl.innerHTML = `Showing <strong>${courses.length}</strong> course${courses.length !== 1 ? 's' : ''}`;
        }

        if (courses.length === 0) {
            grid.innerHTML = `
                <div class="no-results" style="grid-column: 1 / -1;">
                    <div class="no-results-icon">🔍</div>
                    <h3>No courses found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                    <button class="btn btn-primary" onclick="Courses.clearAllFilters()">Clear All Filters</button>
                </div>
            `;
            return;
        }

        grid.innerHTML = courses.map(course => this.renderCourseCard(course)).join('');

        // Attach wishlist button events
        grid.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!App.isLoggedIn()) {
                    App.showToast('Please login to add courses to wishlist', 'warning');
                    window.location.href = 'login.html';
                    return;
                }
                const courseId = btn.dataset.courseId;
                const added = App.toggleWishlist(courseId);
                btn.classList.toggle('active', added);
                btn.innerHTML = added ? '❤️' : '🤍';
                App.showToast(added ? 'Added to wishlist' : 'Removed from wishlist', 'success');
            });
        });

        this.renderActiveFilters();
    },

    /**
     * Render a single course card
     */
    renderCourseCard(course) {
        const isWishlisted = App.isInWishlist(course.id);
        const isEnrolled = App.isEnrolled(course.id);
        const progress = isEnrolled ? App.getCourseProgress(course.id) : 0;

        return `
            <div class="course-card">
                <a href="course-details.html?id=${course.id}" style="text-decoration:none;color:inherit;">
                    <div class="course-card-image">
                        <img src="${course.image}" alt="${App.escapeHtml(course.title)}" loading="lazy">
                        <span class="course-card-badge ${App.getDifficultyClass(course.difficulty)}">${course.difficulty}</span>
                        <button class="course-card-wishlist wishlist-btn ${isWishlisted ? 'active' : ''}" 
                                data-course-id="${course.id}" 
                                aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
                            ${isWishlisted ? '❤️' : '🤍'}
                        </button>
                    </div>
                    <div class="course-card-body">
                        <div class="course-card-category">${App.escapeHtml(course.category)}</div>
                        <h3 class="course-card-title">${App.escapeHtml(course.title)}</h3>
                        <p class="course-card-instructor">${App.escapeHtml(course.instructor)}</p>
                        <div class="course-card-meta">
                            <div class="course-card-rating">
                                <span class="stars">${App.renderStars(course.rating)}</span>
                                <span class="rating-num">${course.rating}</span>
                                <span class="reviews">(${course.reviews || 0})</span>
                            </div>
                            <span>📖 ${course.totalLessons || course.lessons.length} lessons</span>
                            <span>⏱️ ${course.duration}</span>
                        </div>
                        <div class="course-card-footer">
                            ${isEnrolled ? `
                                <div class="course-card-progress">
                                    <div class="progress-bar">
                                        <div class="progress-bar-fill" style="width: ${progress}%"></div>
                                    </div>
                                    <div class="progress-text">${progress}% Complete</div>
                                </div>
                                <a href="learning.html?courseId=${course.id}&lessonId=1" class="btn btn-sm btn-primary" onclick="event.stopPropagation()">Continue</a>
                            ` : `
                                <div></div>
                                <span class="btn btn-sm btn-outline" onclick="event.stopPropagation()">View Course</span>
                            `}
                        </div>
                    </div>
                </a>
            </div>
        `;
    },

    /**
     * Render featured courses on home page
     */
    renderFeaturedCourses() {
        const grid = document.getElementById('featuredCoursesGrid');
        if (!grid) return;

        const courses = App.getAllCourses()
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 3);

        grid.innerHTML = courses.map(course => this.renderCourseCard(course)).join('');

        // Attach wishlist events
        grid.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!App.isLoggedIn()) {
                    App.showToast('Please login to add courses to wishlist', 'warning');
                    window.location.href = 'login.html';
                    return;
                }
                const courseId = btn.dataset.courseId;
                const added = App.toggleWishlist(courseId);
                btn.classList.toggle('active', added);
                btn.innerHTML = added ? '❤️' : '🤍';
                App.showToast(added ? 'Added to wishlist' : 'Removed from wishlist', 'success');
            });
        });
    },

    /**
     * Render category cards on home page
     */
    renderCategories() {
        const grid = document.getElementById('categoriesGrid');
        if (!grid) return;

        const courses = App.getAllCourses();
        const categoryCounts = {};
        courses.forEach(c => {
            categoryCounts[c.category] = (categoryCounts[c.category] || 0) + 1;
        });

        const categories = typeof COURSE_CATEGORIES !== 'undefined' ? COURSE_CATEGORIES : Object.keys(categoryCounts);

        grid.innerHTML = categories.map(cat => `
            <a href="courses.html?category=${encodeURIComponent(cat)}" class="category-card">
                <div class="category-icon">${App.getCategoryIcon(cat)}</div>
                <div>
                    <h3>${App.escapeHtml(cat)}</h3>
                    <span>${categoryCounts[cat] || 0} courses</span>
                </div>
            </a>
        `).join('');
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Only init if we're on the courses page
    if (document.getElementById('coursesGrid') || document.getElementById('featuredCoursesGrid')) {
        Courses.init();
        Courses.renderFeaturedCourses();
        Courses.renderCategories();
    }
});