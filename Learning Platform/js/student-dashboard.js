/* ============================================
   STUDENT-DASHBOARD.JS - Student Dashboard Logic
   ============================================ */

const StudentDashboard = {
    /**
     * Initialize student dashboard
     */
    init() {
        if (!App.requireRole('student')) return;

        this.setWelcomeMessage();
        this.renderStatsCards();
        this.renderContinueLearning();
        this.renderCertificates();
        this.renderRecentActivity();
        this.initSidebar();
    },

    /**
     * Set personalized welcome message
     */
    setWelcomeMessage() {
        const el = document.getElementById('welcomeMessage');
        if (el) {
            const user = App.getCurrentUser();
            const hour = new Date().getHours();
            let greeting = 'Good morning';
            if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
            if (hour >= 17) greeting = 'Good evening';
            el.textContent = `${greeting}, ${user.fullName}!`;
        }
    },

    /**
     * Render stats cards
     */
    renderStatsCards() {
        Progress.renderStatsCards();
    },

    /**
     * Render continue learning section
     */
    renderContinueLearning() {
        Progress.renderContinueLearning('continueLearningGrid', 4);
    },

    /**
     * Render earned certificates
     */
    renderCertificates() {
        const container = document.getElementById('certificatesList');
        if (!container) return;

        const certs = App.getCertificates();

        if (certs.length === 0) {
            container.innerHTML = `
                <div class="no-items">
                    <p>No certificates earned yet. Complete a course and pass its quiz to earn a certificate!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = certs.map(cert => `
            <div class="certificate-card">
                <div class="certificate-icon">📜</div>
                <div class="certificate-info">
                    <h4>${App.escapeHtml(cert.courseName)}</h4>
                    <p>Earned on ${cert.dateFormatted} · ID: ${cert.id}</p>
                </div>
                <a href="certificate.html?courseId=${cert.courseId}" class="btn btn-sm btn-outline">View</a>
            </div>
        `).join('');
    },

    /**
     * Render recent activity
     */
    renderRecentActivity() {
        const container = document.getElementById('recentActivity');
        if (!container) return;

        const userId = App.getCurrentUserId();
        const activities = [];

        // Get enrollments as activity
        const enrollments = App.getEnrollments();
        enrollments.forEach(courseId => {
            const course = App.getCourseById(courseId);
            if (course) {
                activities.push({
                    icon: '📚',
                    iconClass: 'blue',
                    text: `Enrolled in "${course.title}"`,
                    time: new Date(Date.now() - Math.random() * 7 * 86400000).toISOString()
                });
            }
        });

        // Get completed lessons
        const allProgress = Storage.get('lms_progress', {});
        Object.keys(allProgress).forEach(key => {
            if (key.startsWith(userId + '_')) {
                const courseId = key.replace(userId + '_', '');
                const course = App.getCourseById(courseId);
                const lessonIds = allProgress[key];
                if (course && lessonIds.length > 0) {
                    const lastLessonId = lessonIds[lessonIds.length - 1];
                    const lesson = course.lessons.find(l => String(l.id) === lastLessonId);
                    if (lesson) {
                        activities.push({
                            icon: '✅',
                            iconClass: 'green',
                            text: `Completed "${lesson.title}" in "${course.title}"`,
                            time: new Date(Date.now() - Math.random() * 3 * 86400000).toISOString()
                        });
                    }
                }
            }
        });

        // Get quiz attempts
        const allQuiz = Storage.get('lms_quizAttempts', {});
        Object.keys(allQuiz).forEach(key => {
            if (key.startsWith(userId + '_')) {
                const courseId = key.replace(userId + '_', '');
                const course = App.getCourseById(courseId);
                const attempts = allQuiz[key];
                if (course && attempts.length > 0) {
                    const lastAttempt = attempts[attempts.length - 1];
                    activities.push({
                        icon: lastAttempt.passed ? '🏆' : '📝',
                        iconClass: lastAttempt.passed ? 'purple' : 'orange',
                        text: `${lastAttempt.passed ? 'Passed' : 'Took'} quiz for "${course.title}" - ${lastAttempt.percentage}%`,
                        time: lastAttempt.date
                    });
                }
            }
        });

        // Get certificates
        const certs = App.getCertificates();
        certs.forEach(cert => {
            activities.push({
                icon: '📜',
                iconClass: 'purple',
                text: `Earned certificate for "${cert.courseName}"`,
                time: cert.date
            });
        });

        // Sort by time (newest first)
        activities.sort((a, b) => new Date(b.time) - new Date(a.time));

        if (activities.length === 0) {
            container.innerHTML = `
                <div class="no-items">
                    <p>No recent activity. Start learning to see your progress here!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = activities.slice(0, 8).map(act => `
            <div class="activity-item">
                <div class="activity-icon ${act.iconClass}">${act.icon}</div>
                <div class="activity-content">
                    <p>${App.escapeHtml(act.text)}</p>
                    <span class="activity-time">${App.timeAgo(act.time)}</span>
                </div>
            </div>
        `).join('');
    },

    /**
     * Initialize sidebar toggle and active state
     */
    initSidebar() {
        const toggleBtn = document.getElementById('sidebarToggle');
        const sidebar = document.querySelector('.dashboard-sidebar');

        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });

            // Close sidebar on outside click (mobile)
            document.addEventListener('click', (e) => {
                if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
                    if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
                        sidebar.classList.remove('open');
                    }
                }
            });
        }

        // Set active sidebar link
        const currentPage = window.location.pathname.split('/').pop() || 'student-dashboard.html';
        document.querySelectorAll('.sidebar-link').forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('active');
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('welcomeMessage')) {
        StudentDashboard.init();
    }
});