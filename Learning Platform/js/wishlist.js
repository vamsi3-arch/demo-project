/* ============================================
   WISHLIST.JS - Wishlist Page Logic
   ============================================ */

const Wishlist = {
    /**
     * Initialize wishlist page
     */
    init() {
        if (!App.requireAuth()) return;
        this.renderWishlist();
    },

    /**
     * Render the wishlist page
     */
    renderWishlist() {
        const grid = document.getElementById('wishlistGrid');
        const countEl = document.getElementById('wishlistCount');
        if (!grid) return;

        const wishlistIds = App.getWishlist();

        if (countEl) {
            countEl.textContent = wishlistIds.length;
        }

        if (wishlistIds.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <div class="empty-state-icon">❤️</div>
                    <h3>Your wishlist is empty</h3>
                    <p>Browse courses and add the ones you're interested in to your wishlist.</p>
                    <a href="courses.html" class="btn btn-primary">Browse Courses</a>
                </div>
            `;
            return;
        }

        const courses = wishlistIds
            .map(id => App.getCourseById(id))
            .filter(c => c !== undefined);

        if (courses.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <div class="empty-state-icon">🔍</div>
                    <h3>No matching courses found</h3>
                    <p>The courses in your wishlist may have been removed.</p>
                    <a href="courses.html" class="btn btn-primary">Browse Courses</a>
                </div>
            `;
            return;
        }

        grid.innerHTML = courses.map(course => this.renderWishlistCard(course)).join('');

        // Attach remove from wishlist events
        grid.querySelectorAll('.wishlist-remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const courseId = btn.dataset.courseId;
                App.toggleWishlist(courseId);
                this.renderWishlist();
                App.showToast('Removed from wishlist', 'info');
            });
        });
    },

    /**
     * Render a wishlist course card with remove button
     */
    renderWishlistCard(course) {
        const isEnrolled = App.isEnrolled(course.id);
        const progress = isEnrolled ? App.getCourseProgress(course.id) : 0;

        return `
            <div class="course-card">
                <a href="course-details.html?id=${course.id}" style="text-decoration:none;color:inherit;">
                    <div class="course-card-image">
                        <img src="${course.image}" alt="${App.escapeHtml(course.title)}" loading="lazy">
                        <span class="course-card-badge ${App.getDifficultyClass(course.difficulty)}">${course.difficulty}</span>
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
                <button class="wishlist-remove-btn btn btn-ghost btn-sm" 
                        data-course-id="${course.id}"
                        aria-label="Remove from wishlist"
                        style="position:absolute;top:12px;right:12px;background:rgba(255,255,255,0.9);border-radius:50%;width:36px;height:36px;padding:0;display:flex;align-items:center;justify-content:center;font-size:1rem;color:var(--danger);">
                    ✕
                </button>
            </div>
        `;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('wishlistGrid')) {
        Wishlist.init();
    }
});