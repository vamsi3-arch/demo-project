/* ============================================
   APP.JS - Core Application Logic
   Online Learning Platform
   
   SECURITY NOTE: Authentication and user data stored in LocalStorage 
   are for DEMONSTRATION PURPOSES ONLY. This is NOT secure for production.
   A production version requires backend authentication, password hashing,
   database storage, server-side authorization, and secure sessions/tokens.
   ============================================ */

/**
 * LocalStorage Helper Class
 * Provides clean, reusable methods for LocalStorage operations
 */
class Storage {
    static get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.warn(`Storage.get error for key "${key}":`, e);
            return defaultValue;
        }
    }

    static set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.warn(`Storage.set error for key "${key}":`, e);
        }
    }

    static remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.warn(`Storage.remove error for key "${key}":`, e);
        }
    }

    static clear() {
        try {
            localStorage.clear();
        } catch (e) {
            console.warn('Storage.clear error:', e);
        }
    }
}

/**
 * App - Main Application Controller
 */
const App = {
    /**
     * Initialize the application
     */
    init() {
        this.initTheme();
        this.initDemoUsers();
        this.initNavbar();
        this.initNotifications();
        this.initProfileDropdown();
        this.initToastContainer();
        this.updateNavbarAuth();
    },

    /**
     * Initialize theme from LocalStorage
     */
    initTheme() {
        const theme = Storage.get('lms_theme', 'light');
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcon(theme);
    },

    /**
     * Toggle between light and dark theme
     */
    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        Storage.set('lms_theme', next);
        this.updateThemeIcon(next);
    },

    /**
     * Update the theme toggle button icon
     */
    updateThemeIcon(theme) {
        const btn = document.getElementById('themeToggle');
        if (btn) {
            btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
            btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        }
    },

    /**
     * Create demo users if they don't exist
     */
    initDemoUsers() {
        const users = Storage.get('lms_users', []);
        if (users.length === 0) {
            const demoUsers = [
                {
                    id: 'student_demo',
                    fullName: 'John Student',
                    email: 'student@demo.com',
                    password: 'password123',
                    role: 'student',
                    joinDate: new Date().toISOString()
                },
                {
                    id: 'instructor_demo',
                    fullName: 'Alex Johnson',
                    email: 'instructor@demo.com',
                    password: 'password123',
                    role: 'instructor',
                    joinDate: new Date().toISOString()
                }
            ];
            Storage.set('lms_users', demoUsers);
        }

        // Initialize notifications for demo users
        this.initDefaultNotifications();
    },

    /**
     * Initialize default notifications
     */
    initDefaultNotifications() {
        const notifications = Storage.get('lms_notifications', {});
        const userId = this.getCurrentUserId();

        if (userId && !notifications[userId]) {
            notifications[userId] = [
                {
                    id: 'n1',
                    text: 'Welcome to LearnHub! Start exploring courses.',
                    icon: '🎉',
                    time: new Date(Date.now() - 3600000).toISOString(),
                    read: false
                },
                {
                    id: 'n2',
                    text: 'New course available: Full Stack Web Development',
                    icon: '📚',
                    time: new Date(Date.now() - 7200000).toISOString(),
                    read: false
                },
                {
                    id: 'n3',
                    text: 'Complete your profile to get personalized recommendations.',
                    icon: '👤',
                    time: new Date(Date.now() - 86400000).toISOString(),
                    read: false
                }
            ];
            Storage.set('lms_notifications', notifications);
        }
    },

    /**
     * Initialize navbar functionality
     */
    initNavbar() {
        // Theme toggle
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => this.toggleTheme());
        }

        // Hamburger menu
        const hamburger = document.getElementById('hamburgerBtn');
        const mobileNav = document.getElementById('mobileNav');
        if (hamburger && mobileNav) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                mobileNav.classList.toggle('open');
                document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
            });

            // Close mobile nav on link click
            mobileNav.querySelectorAll('a, button').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    mobileNav.classList.remove('open');
                    document.body.style.overflow = '';
                });
            });
        }

        // Navbar search
        const navSearch = document.getElementById('navSearch');
        if (navSearch) {
            navSearch.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const query = navSearch.value.trim();
                    if (query) {
                        window.location.href = `courses.html?search=${encodeURIComponent(query)}`;
                    }
                }
            });
        }
    },

    /**
     * Initialize notification dropdown
     */
    initNotifications() {
        const notifBtn = document.getElementById('notificationBtn');
        const notifDropdown = document.getElementById('notificationDropdown');

        if (notifBtn && notifDropdown) {
            notifBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                notifDropdown.classList.toggle('open');
                // Close profile dropdown if open
                const profileMenu = document.getElementById('profileDropdown');
                if (profileMenu) profileMenu.classList.remove('open');
                this.renderNotifications();
            });

            // Close on outside click
            document.addEventListener('click', (e) => {
                if (!notifDropdown.contains(e.target) && !notifBtn.contains(e.target)) {
                    notifDropdown.classList.remove('open');
                }
            });
        }

        this.updateNotificationBadge();
    },

    /**
     * Render notifications in dropdown
     */
    renderNotifications() {
        const list = document.getElementById('notificationList');
        if (!list) return;

        const userId = this.getCurrentUserId();
        const notifications = Storage.get('lms_notifications', {});
        const userNotifs = (userId && notifications[userId]) ? notifications[userId] : [];

        if (userNotifs.length === 0) {
            list.innerHTML = '<div class="notification-empty">No notifications yet</div>';
            return;
        }

        list.innerHTML = userNotifs.map(n => `
            <div class="notification-item ${n.read ? '' : 'unread'}" data-id="${n.id}">
                <div class="notif-icon">${n.icon || '🔔'}</div>
                <div class="notif-content">
                    <div class="notif-text">${this.escapeHtml(n.text)}</div>
                    <div class="notif-time">${this.timeAgo(n.time)}</div>
                </div>
            </div>
        `).join('');

        // Add click handlers
        list.querySelectorAll('.notification-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = item.dataset.id;
                this.markNotificationRead(id);
                item.classList.remove('unread');
            });
        });

        // Mark all as read button
        const markAllBtn = document.getElementById('markAllReadBtn');
        if (markAllBtn) {
            markAllBtn.onclick = () => this.markAllNotificationsRead();
        }
    },

    /**
     * Update notification badge count
     */
    updateNotificationBadge() {
        const badge = document.getElementById('notificationBadge');
        if (!badge) return;

        const userId = this.getCurrentUserId();
        const notifications = Storage.get('lms_notifications', {});
        const userNotifs = (userId && notifications[userId]) ? notifications[userId] : [];
        const unreadCount = userNotifs.filter(n => !n.read).length;

        if (unreadCount > 0) {
            badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    },

    /**
     * Mark a single notification as read
     */
    markNotificationRead(notifId) {
        const userId = this.getCurrentUserId();
        if (!userId) return;

        const notifications = Storage.get('lms_notifications', {});
        if (notifications[userId]) {
            const notif = notifications[userId].find(n => n.id === notifId);
            if (notif) {
                notif.read = true;
                Storage.set('lms_notifications', notifications);
                this.updateNotificationBadge();
            }
        }
    },

    /**
     * Mark all notifications as read
     */
    markAllNotificationsRead() {
        const userId = this.getCurrentUserId();
        if (!userId) return;

        const notifications = Storage.get('lms_notifications', {});
        if (notifications[userId]) {
            notifications[userId].forEach(n => n.read = true);
            Storage.set('lms_notifications', notifications);
            this.updateNotificationBadge();
            this.renderNotifications();
        }
    },

    /**
     * Add a notification for a user
     */
    addNotification(userId, text, icon = '🔔') {
        const notifications = Storage.get('lms_notifications', {});
        if (!notifications[userId]) {
            notifications[userId] = [];
        }

        notifications[userId].unshift({
            id: 'n' + Date.now(),
            text: text,
            icon: icon,
            time: new Date().toISOString(),
            read: false
        });

        // Keep max 20 notifications per user
        if (notifications[userId].length > 20) {
            notifications[userId] = notifications[userId].slice(0, 20);
        }

        Storage.set('lms_notifications', notifications);
        this.updateNotificationBadge();
    },

    /**
     * Initialize profile dropdown
     */
    initProfileDropdown() {
        const profileBtn = document.getElementById('profileDropdownBtn');
        const profileMenu = document.getElementById('profileDropdown');

        if (profileBtn && profileMenu) {
            profileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                profileMenu.classList.toggle('open');
                // Close notification dropdown if open
                const notifDropdown = document.getElementById('notificationDropdown');
                if (notifDropdown) notifDropdown.classList.remove('open');
            });

            document.addEventListener('click', (e) => {
                if (!profileMenu.contains(e.target) && !profileBtn.contains(e.target)) {
                    profileMenu.classList.remove('open');
                }
            });
        }
    },

    /**
     * Initialize toast container
     */
    initToastContainer() {
        if (!document.getElementById('toastContainer')) {
            const container = document.createElement('div');
            container.id = 'toastContainer';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
    },

    /**
     * Show a toast notification
     */
    showToast(message, type = 'info', duration = 3500) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
            <span>${this.escapeHtml(message)}</span>
            <button class="toast-close" aria-label="Close notification">&times;</button>
        `;

        container.appendChild(toast);

        const closeBtn = toast.querySelector('.toast-close');
        const removeToast = () => {
            toast.style.animation = 'toastOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        };

        closeBtn.addEventListener('click', removeToast);
        setTimeout(removeToast, duration);
    },

    /**
     * Update navbar based on auth state
     */
    updateNavbarAuth() {
        const user = this.getCurrentUser();
        const authLinks = document.querySelectorAll('.auth-link');
        const userMenus = document.querySelectorAll('.user-menu');
        const notifBtns = document.querySelectorAll('.notification-show');

        if (user) {
            authLinks.forEach(el => el.style.display = 'none');
            userMenus.forEach(el => el.style.display = '');
            notifBtns.forEach(el => el.style.display = '');

            // Update profile name
            const profileNames = document.querySelectorAll('.profile-name');
            profileNames.forEach(el => {
                el.textContent = user.fullName;
            });

            // Update avatar initials
            const avatars = document.querySelectorAll('.profile-avatar');
            avatars.forEach(el => {
                el.textContent = this.getInitials(user.fullName);
            });

            // Update dashboard link
            const dashLinks = document.querySelectorAll('.dashboard-link');
            dashLinks.forEach(el => {
                el.href = user.role === 'instructor' ? 'instructor-dashboard.html' : 'student-dashboard.html';
            });

            // Show/hide instructor-only items
            const instructorItems = document.querySelectorAll('.instructor-only');
            instructorItems.forEach(el => {
                el.style.display = user.role === 'instructor' ? '' : 'none';
            });

            // Update mobile nav
            const mobileAuth = document.querySelectorAll('.mobile-auth-link');
            const mobileUser = document.querySelectorAll('.mobile-user-menu');
            mobileAuth.forEach(el => el.style.display = 'none');
            mobileUser.forEach(el => el.style.display = '');
        } else {
            authLinks.forEach(el => el.style.display = '');
            userMenus.forEach(el => el.style.display = 'none');
            notifBtns.forEach(el => el.style.display = 'none');

            const mobileAuth = document.querySelectorAll('.mobile-auth-link');
            const mobileUser = document.querySelectorAll('.mobile-user-menu');
            mobileAuth.forEach(el => el.style.display = '');
            mobileUser.forEach(el => el.style.display = 'none');
        }
    },

    /**
     * Get current logged-in user
     */
    getCurrentUser() {
        return Storage.get('lms_currentUser', null);
    },

    /**
     * Get current user ID
     */
    getCurrentUserId() {
        const user = this.getCurrentUser();
        return user ? user.id : null;
    },

    /**
     * Check if user is logged in
     */
    isLoggedIn() {
        return this.getCurrentUser() !== null;
    },

    /**
     * Get user initials from full name
     */
    getInitials(name) {
        if (!name) return '?';
        const parts = name.trim().split(/\s+/);
        if (parts.length === 1) return parts[0][0].toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    },

    /**
     * Generate a simple unique ID
     */
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    },

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    /**
     * Format time ago from ISO date
     */
    timeAgo(dateString) {
        const now = new Date();
        const date = new Date(dateString);
        const seconds = Math.floor((now - date) / 1000);

        if (seconds < 60) return 'Just now';
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
        return date.toLocaleDateString();
    },

    /**
     * Get all courses (base + instructor-created)
     */
    getAllCourses() {
        const baseCourses = typeof COURSE_DATA !== 'undefined' ? [...COURSE_DATA] : [];
        const instructorCourses = Storage.get('lms_instructorCourses', []);
        return [...baseCourses, ...instructorCourses];
    },

    /**
     * Get a single course by ID
     */
    getCourseById(courseId) {
        return this.getAllCourses().find(c => c.id == courseId);
    },

    /**
     * Get enrollments for current user
     */
    getEnrollments() {
        const userId = this.getCurrentUserId();
        if (!userId) return [];
        const all = Storage.get('lms_enrollments', {});
        return all[userId] || [];
    },

    /**
     * Enroll in a course
     */
    enrollInCourse(courseId) {
        const userId = this.getCurrentUserId();
        if (!userId) return false;

        const all = Storage.get('lms_enrollments', {});
        if (!all[userId]) all[userId] = [];

        if (all[userId].includes(String(courseId))) return false;

        all[userId].push(String(courseId));
        Storage.set('lms_enrollments', all);

        // Add notification
        const course = this.getCourseById(courseId);
        if (course) {
            this.addNotification(userId, `You enrolled in "${course.title}"`, '📚');
        }

        return true;
    },

    /**
     * Check if enrolled in a course
     */
    isEnrolled(courseId) {
        return this.getEnrollments().includes(String(courseId));
    },

    /**
     * Get wishlist for current user
     */
    getWishlist() {
        const userId = this.getCurrentUserId();
        if (!userId) return [];
        const all = Storage.get('lms_wishlist', {});
        return all[userId] || [];
    },

    /**
     * Toggle wishlist item
     */
    toggleWishlist(courseId) {
        const userId = this.getCurrentUserId();
        if (!userId) return false;

        const all = Storage.get('lms_wishlist', {});
        if (!all[userId]) all[userId] = [];

        const idx = all[userId].indexOf(String(courseId));
        if (idx > -1) {
            all[userId].splice(idx, 1);
            Storage.set('lms_wishlist', all);
            return false;
        } else {
            all[userId].push(String(courseId));
            Storage.set('lms_wishlist', all);
            return true;
        }
    },

    /**
     * Check if course is in wishlist
     */
    isInWishlist(courseId) {
        return this.getWishlist().includes(String(courseId));
    },

    /**
     * Get lesson progress for a course
     */
    getLessonProgress(courseId) {
        const userId = this.getCurrentUserId();
        if (!userId) return [];
        const all = Storage.get('lms_progress', {});
        const key = `${userId}_${courseId}`;
        return all[key] || [];
    },

    /**
     * Mark a lesson as completed
     */
    markLessonComplete(courseId, lessonId) {
        const userId = this.getCurrentUserId();
        if (!userId) return;

        const all = Storage.get('lms_progress', {});
        const key = `${userId}_${courseId}`;
        if (!all[key]) all[key] = [];

        if (!all[key].includes(String(lessonId))) {
            all[key].push(String(lessonId));
            Storage.set('lms_progress', all);

            // Check if course is complete
            const course = this.getCourseById(courseId);
            if (course && all[key].length === course.lessons.length) {
                this.addNotification(userId, `Congratulations! You completed "${course.title}"!`, '🎓');
            }
        }
    },

    /**
     * Check if a lesson is completed
     */
    isLessonComplete(courseId, lessonId) {
        return this.getLessonProgress(courseId).includes(String(lessonId));
    },

    /**
     * Get course progress percentage
     */
    getCourseProgress(courseId) {
        const course = this.getCourseById(courseId);
        if (!course || !course.lessons) return 0;
        const completed = this.getLessonProgress(courseId).length;
        return Math.round((completed / course.lessons.length) * 100);
    },

    /**
     * Check if course is fully completed
     */
    isCourseComplete(courseId) {
        return this.getCourseProgress(courseId) === 100;
    },

    /**
     * Get quiz attempts for a course
     */
    getQuizAttempts(courseId) {
        const userId = this.getCurrentUserId();
        if (!userId) return [];
        const all = Storage.get('lms_quizAttempts', {});
        const key = `${userId}_${courseId}`;
        return all[key] || [];
    },

    /**
     * Save quiz attempt
     */
    saveQuizAttempt(courseId, score, total, percentage) {
        const userId = this.getCurrentUserId();
        if (!userId) return;

        const all = Storage.get('lms_quizAttempts', {});
        const key = `${userId}_${courseId}`;
        if (!all[key]) all[key] = [];

        all[key].push({
            score: score,
            total: total,
            percentage: percentage,
            passed: percentage >= QUIZ_PASSING_SCORE,
            date: new Date().toISOString()
        });

        Storage.set('lms_quizAttempts', all);

        if (percentage >= QUIZ_PASSING_SCORE) {
            this.addNotification(userId, `You passed the quiz for course ID ${courseId}!`, '🏆');
        }
    },

    /**
     * Get best quiz score for a course
     */
    getBestQuizScore(courseId) {
        const attempts = this.getQuizAttempts(courseId);
        if (attempts.length === 0) return null;
        return attempts.reduce((best, a) => a.percentage > best.percentage ? a : best);
    },

    /**
     * Check if certificate is available
     */
    isCertificateAvailable(courseId) {
        return this.isCourseComplete(courseId) && this.hasPassedQuiz(courseId);
    },

    /**
     * Check if user passed quiz for a course
     */
    hasPassedQuiz(courseId) {
        const best = this.getBestQuizScore(courseId);
        return best !== null && best.percentage >= QUIZ_PASSING_SCORE;
    },

    /**
     * Get earned certificates
     */
    getCertificates() {
        const userId = this.getCurrentUserId();
        if (!userId) return [];
        const all = Storage.get('lms_certificates', {});
        return all[userId] || [];
    },

    /**
     * Generate and save a certificate
     */
    generateCertificate(courseId) {
        const userId = this.getCurrentUserId();
        if (!userId) return null;

        const user = this.getCurrentUser();
        const course = this.getCourseById(courseId);
        if (!user || !course) return null;

        const cert = {
            id: 'CERT-' + this.generateId().toUpperCase(),
            courseId: String(courseId),
            courseName: course.title,
            studentName: user.fullName,
            instructorName: course.instructor,
            date: new Date().toISOString(),
            dateFormatted: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        };

        const all = Storage.get('lms_certificates', {});
        if (!all[userId]) all[userId] = [];

        // Avoid duplicates
        if (!all[userId].find(c => c.courseId === String(courseId))) {
            all[userId].push(cert);
            Storage.set('lms_certificates', all);
            this.addNotification(userId, `Certificate unlocked for "${course.title}"!`, '📜');
        }

        return cert;
    },

    /**
     * Get profile data for a user
     */
    getProfile(userId) {
        const all = Storage.get('lms_profiles', {});
        return all[userId || this.getCurrentUserId()] || null;
    },

    /**
     * Save profile data
     */
    saveProfile(data) {
        const userId = this.getCurrentUserId();
        if (!userId) return;

        const all = Storage.get('lms_profiles', {});
        all[userId] = {
            ...all[userId],
            ...data,
            updatedAt: new Date().toISOString()
        };
        Storage.set('lms_profiles', all);

        // Also update current user name if changed
        if (data.fullName) {
            const user = this.getCurrentUser();
            if (user) {
                user.fullName = data.fullName;
                Storage.set('lms_currentUser', user);
                // Update in users list too
                const users = Storage.get('lms_users', []);
                const idx = users.findIndex(u => u.id === userId);
                if (idx > -1) {
                    users[idx].fullName = data.fullName;
                    Storage.set('lms_users', users);
                }
            }
        }
    },

    /**
     * Logout current user
     */
    logout() {
        Storage.remove('lms_currentUser');
        this.updateNavbarAuth();
        window.location.href = 'index.html';
    },

    /**
     * Require authentication - redirect if not logged in
     */
    requireAuth() {
        if (!this.isLoggedIn()) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    },

    /**
     * Require specific role
     */
    requireRole(role) {
        if (!this.requireAuth()) return false;
        const user = this.getCurrentUser();
        if (user.role !== role) {
            window.location.href = role === 'instructor' ? 'student-dashboard.html' : 'instructor-dashboard.html';
            return false;
        }
        return true;
    },

    /**
     * Render stars HTML from rating
     */
    renderStars(rating) {
        let stars = '';
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5;
        for (let i = 0; i < full; i++) stars += '★';
        if (half) stars += '★';
        const empty = 5 - full - (half ? 1 : 0);
        for (let i = 0; i < empty; i++) stars += '☆';
        return stars;
    },

    /**
     * Get difficulty badge class
     */
    getDifficultyClass(difficulty) {
        const map = { 'Beginner': 'badge-beginner', 'Intermediate': 'badge-intermediate', 'Advanced': 'badge-advanced' };
        return map[difficulty] || 'badge-beginner';
    },

    /**
     * Get category icon
     */
    getCategoryIcon(category) {
        const icons = {
            'Web Development': '🌐',
            'Programming': '💻',
            'Design': '🎨',
            'Data Science': '📊',
            'Mobile Development': '📱',
            'Business': '💼',
            'Marketing': '📢',
            'Photography': '📷'
        };
        return icons[category] || '📘';
    },

    /**
     * Get resource icon by type
     */
    getResourceIcon(type) {
        const icons = { 'pdf': '📄', 'zip': '📦', 'link': '🔗', 'text': '📝' };
        return icons[type] || '📄';
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});