/* ============================================
   LEARNING.JS - Video Lesson Player Logic
   ============================================ */

const Learning = {
    course: null,
    currentLessonIndex: 0,
    sidebarOpen: false,

    /**
     * Initialize learning page
     */
    init() {
        if (!App.requireAuth()) return;

        const params = new URLSearchParams(window.location.search);
        const courseId = params.get('courseId');
        const lessonId = parseInt(params.get('lessonId')) || 1;

        if (!courseId) {
            window.location.href = 'courses.html';
            return;
        }

        // Check enrollment
        if (!App.isEnrolled(courseId)) {
            App.showToast('Please enroll in this course first', 'warning');
            window.location.href = `course-details.html?id=${courseId}`;
            return;
        }

        this.course = App.getCourseById(courseId);
        if (!this.course || !this.course.lessons) {
            App.showToast('Course not found', 'error');
            window.location.href = 'courses.html';
            return;
        }

        // Find current lesson index
        this.currentLessonIndex = this.course.lessons.findIndex(l => l.id === lessonId);
        if (this.currentLessonIndex === -1) this.currentLessonIndex = 0;

        this.renderPage();
        this.initSidebarToggle();
        this.loadLesson(this.currentLessonIndex);
    },

    /**
     * Render the full learning page structure
     */
    renderPage() {
        // Set page title
        document.title = `${this.course.lessons[this.currentLessonIndex].title} - ${this.course.title} | LearnHub`;

        // Render sidebar lessons list
        this.renderSidebarLessons();

        // Render course progress
        this.renderProgress();

        // Render resources
        this.renderResources();

        // Render quiz CTA
        this.renderQuizCTA();

        // Set course header info
        const headerName = document.getElementById('sidebarCourseName');
        if (headerName) headerName.textContent = this.course.title;

        const headerLessons = document.getElementById('sidebarLessonCount');
        if (headerLessons) headerLessons.textContent = `${this.course.lessons.length} lessons`;

        // Set lesson course name below video
        const lessonCourseName = document.getElementById('lessonCourseName');
        if (lessonCourseName) lessonCourseName.textContent = this.course.title;
    },

    /**
     * Load and display a lesson
     */
    loadLesson(index) {
        if (index < 0 || index >= this.course.lessons.length) return;

        this.currentLessonIndex = index;
        const lesson = this.course.lessons[index];

        // Update video iframe
        const videoContainer = document.getElementById('videoContainer');
        if (videoContainer) {
            videoContainer.innerHTML = `
                <iframe
                    src="https://www.youtube.com/embed/${lesson.youtubeId}"
                    title="${App.escapeHtml(lesson.title)}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            `;
        }

        // Update lesson title
        const titleEl = document.getElementById('lessonTitle');
        if (titleEl) titleEl.textContent = lesson.title;

        // Update URL without reloading
        const url = new URL(window.location);
        url.searchParams.set('lessonId', lesson.id);
        window.history.replaceState({}, '', url);

        // Update nav buttons
        const prevBtn = document.getElementById('prevLessonBtn');
        const nextBtn = document.getElementById('nextLessonBtn');
        if (prevBtn) prevBtn.disabled = index === 0;
        if (nextBtn) nextBtn.disabled = index === this.course.lessons.length - 1;

        // Update complete button
        this.updateCompleteButton();

        // Update resources
        this.renderResources();

        // Update sidebar active state
        this.updateSidebarActive();

        // Scroll to top of player
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    /**
     * Update the mark-complete button state
     */
    updateCompleteButton() {
        const btn = document.getElementById('completeLessonBtn');
        if (!btn) return;

        const lesson = this.course.lessons[this.currentLessonIndex];
        const isComplete = App.isLessonComplete(this.course.id, lesson.id);

        if (isComplete) {
            btn.textContent = '✓ Completed';
            btn.classList.add('completed');
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-success');
        } else {
            btn.textContent = 'Mark as Complete';
            btn.classList.remove('completed');
            btn.classList.add('btn-primary');
            btn.classList.remove('btn-success');
        }
    },

    /**
     * Mark current lesson as complete
     */
    markComplete() {
        const lesson = this.course.lessons[this.currentLessonIndex];
        const wasComplete = App.isLessonComplete(this.course.id, lesson.id);

        if (!wasComplete) {
            App.markLessonComplete(this.course.id, lesson.id);
            App.showToast('Lesson marked as complete!', 'success');
        }

        this.updateCompleteButton();
        this.renderSidebarLessons();
        this.renderProgress();
        this.updateSidebarActive();

        // Auto-advance to next lesson
        if (!wasComplete && this.currentLessonIndex < this.course.lessons.length - 1) {
            setTimeout(() => {
                this.loadLesson(this.currentLessonIndex + 1);
            }, 800);
        }
    },

    /**
     * Navigate to previous lesson
     */
    prevLesson() {
        if (this.currentLessonIndex > 0) {
            this.loadLesson(this.currentLessonIndex - 1);
        }
    },

    /**
     * Navigate to next lesson
     */
    nextLesson() {
        if (this.currentLessonIndex < this.course.lessons.length - 1) {
            this.loadLesson(this.currentLessonIndex + 1);
        }
    },

    /**
     * Render sidebar lesson list
     */
    renderSidebarLessons() {
        const list = document.getElementById('sidebarLessonsList');
        if (!list) return;

        const progress = App.getLessonProgress(this.course.id);

        list.innerHTML = this.course.lessons.map((lesson, idx) => {
            const isComplete = progress.includes(String(lesson.id));
            const isCurrent = idx === this.currentLessonIndex;
            let statusClass = 'upcoming';
            let statusIcon = '';

            if (isComplete) {
                statusClass = 'completed';
                statusIcon = '✓';
            } else if (isCurrent) {
                statusClass = 'active';
                statusIcon = '▶';
            } else {
                statusIcon = idx + 1;
            }

            return `
                <div class="sidebar-lesson-item ${statusClass} ${isCurrent ? 'active' : ''}" 
                     data-index="${idx}" 
                     role="button" 
                     tabindex="0"
                     aria-label="${lesson.title}">
                    <div class="sl-status">${statusIcon}</div>
                    <div class="sl-info">
                        <h4>${App.escapeHtml(lesson.title)}</h4>
                        <span>Lesson ${idx + 1}</span>
                    </div>
                </div>
            `;
        }).join('');

        // Add click handlers
        list.querySelectorAll('.sidebar-lesson-item').forEach(item => {
            const handler = () => {
                const idx = parseInt(item.dataset.index);
                this.loadLesson(idx);
                // Close sidebar on mobile
                if (window.innerWidth <= 1024) {
                    this.closeSidebar();
                }
            };
            item.addEventListener('click', handler);
            item.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handler();
                }
            });
        });

        // Update sidebar progress
        this.updateSidebarProgress();
    },

    /**
     * Update sidebar active lesson
     */
    updateSidebarActive() {
        const items = document.querySelectorAll('.sidebar-lesson-item');
        items.forEach((item, idx) => {
            item.classList.toggle('active', idx === this.currentLessonIndex);
        });
    },

    /**
     * Update sidebar mini progress bar
     */
    updateSidebarProgress() {
        const progress = App.getCourseProgress(this.course.id);
        const bar = document.querySelector('.sidebar-progress-mini .progress-bar-fill');
        const text = document.querySelector('.sidebar-progress-mini .progress-text');

        if (bar) bar.style.width = progress + '%';
        if (text) text.textContent = `${progress}% complete`;
    },

    /**
     * Render progress section below video
     */
    renderProgress() {
        const progress = App.getCourseProgress(this.course.id);
        const completed = App.getLessonProgress(this.course.id).length;
        const total = this.course.lessons.length;

        const barFill = document.querySelector('.learning-progress .progress-bar-fill');
        const completedEl = document.getElementById('progressCompleted');
        const totalEl = document.getElementById('progressTotal');
        const percentEl = document.getElementById('progressPercent');

        if (barFill) barFill.style.width = progress + '%';
        if (completedEl) completedEl.textContent = completed;
        if (totalEl) totalEl.textContent = total;
        if (percentEl) percentEl.textContent = progress + '%';
    },

    /**
     * Render resources for current lesson
     */
    renderResources() {
        const container = document.getElementById('lessonResourcesList');
        if (!container) return;

        const lesson = this.course.lessons[this.currentLessonIndex];

        if (!lesson.resources || lesson.resources.length === 0) {
            container.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.875rem;">No resources for this lesson.</p>';
            return;
        }

        container.innerHTML = lesson.resources.map(res => `
            <div class="resource-item">
                <div class="resource-icon ${res.type || 'pdf'}">${App.getResourceIcon(res.type)}</div>
                <div class="resource-info">
                    <h4>${App.escapeHtml(res.name)}</h4>
                    <p>${res.type ? res.type.toUpperCase() : 'File'}</p>
                </div>
                <a href="${res.url}" class="resource-download" download aria-label="Download ${App.escapeHtml(res.name)}">
                    ⬇ Download
                </a>
            </div>
        `).join('');
    },

    /**
     * Render quiz CTA
     */
    renderQuizCTA() {
        const cta = document.getElementById('quizCTA');
        if (!cta) return;

        const courseComplete = App.isCourseComplete(this.course.id);
        const hasQuiz = this.course.quiz && this.course.quiz.length > 0;
        const bestScore = App.getBestQuizScore(this.course.id);

        if (!hasQuiz) {
            cta.style.display = 'none';
            return;
        }

        cta.style.display = 'flex';

        const statusEl = cta.querySelector('.quiz-cta-info p');
        const btnEl = cta.querySelector('.quiz-cta-btn');

        if (bestScore) {
            if (bestScore.passed) {
                statusEl.textContent = `Best score: ${bestScore.percentage}% - PASSED`;
                if (btnEl) {
                    btnEl.textContent = 'Retake Quiz';
                    btnEl.className = 'btn btn-outline btn-sm quiz-cta-btn';
                }
            } else {
                statusEl.textContent = `Best score: ${bestScore.percentage}% - Need ${QUIZ_PASSING_SCORE}% to pass`;
                if (btnEl) {
                    btnEl.textContent = 'Retake Quiz';
                    btnEl.className = 'btn btn-primary btn-sm quiz-cta-btn';
                }
            }
        } else {
            statusEl.textContent = `${this.course.quiz.length} questions · ${QUIZ_PASSING_SCORE}% passing score`;
            if (btnEl) {
                btnEl.textContent = courseComplete ? 'Take Quiz' : 'Complete all lessons first';
                btnEl.disabled = !courseComplete;
                btnEl.className = courseComplete ? 'btn btn-primary btn-sm quiz-cta-btn' : 'btn btn-primary btn-sm quiz-cta-btn';
                btnEl.style.opacity = courseComplete ? '1' : '0.5';
            }
        }

        if (btnEl) {
            btnEl.onclick = () => {
                if (!courseComplete && !bestScore) {
                    App.showToast('Complete all lessons before taking the quiz', 'warning');
                    return;
                }
                window.location.href = `quiz.html?courseId=${this.course.id}`;
            };
        }
    },

    /**
     * Initialize sidebar toggle for mobile
     */
    initSidebarToggle() {
        const toggleBtn = document.getElementById('learningSidebarToggle');
        const sidebar = document.querySelector('.learning-sidebar');

        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener('click', () => {
                this.sidebarOpen = !this.sidebarOpen;
                sidebar.classList.toggle('open', this.sidebarOpen);
            });

            // Close on outside click (mobile)
            document.addEventListener('click', (e) => {
                if (this.sidebarOpen && !sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
                    this.closeSidebar();
                }
            });
        }
    },

    /**
     * Close sidebar on mobile
     */
    closeSidebar() {
        this.sidebarOpen = false;
        const sidebar = document.querySelector('.learning-sidebar');
        if (sidebar) sidebar.classList.remove('open');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('videoContainer')) {
        Learning.init();

        // Wire up button events
        const prevBtn = document.getElementById('prevLessonBtn');
        const nextBtn = document.getElementById('nextLessonBtn');
        const completeBtn = document.getElementById('completeLessonBtn');

        if (prevBtn) prevBtn.addEventListener('click', () => Learning.prevLesson());
        if (nextBtn) nextBtn.addEventListener('click', () => Learning.nextLesson());
        if (completeBtn) completeBtn.addEventListener('click', () => Learning.markComplete());
    }
});