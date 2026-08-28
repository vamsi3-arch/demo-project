/* ============================================
   PROGRESS.JS - Progress Tracking Utilities
   Used across dashboards and course details
   ============================================ */

const Progress = {
    /**
     * Get overall statistics for the current student
     */
    getStudentStats() {
        const enrollments = App.getEnrollments();
        let completed = 0;
        let totalProgress = 0;
        let certificates = 0;

        enrollments.forEach(courseId => {
            const progress = App.getCourseProgress(courseId);
            totalProgress += progress;

            if (progress === 100) {
                completed++;
            }

            if (App.isCertificateAvailable(courseId) || App.getCertificates().find(c => c.courseId === String(courseId))) {
                certificates++;
            }
        });

        const overallProgress = enrollments.length > 0 ? Math.round(totalProgress / enrollments.length) : 0;

        return {
            enrolled: enrollments.length,
            completed: completed,
            certificates: certificates,
            overallProgress: overallProgress
        };
    },

    /**
     * Get enrolled courses with progress info
     */
    getEnrolledCourses() {
        const enrollments = App.getEnrollments();
        return enrollments.map(courseId => {
            const course = App.getCourseById(courseId);
            if (!course) return null;
            const progress = App.getCourseProgress(courseId);
            const completedLessons = App.getLessonProgress(courseId);
            const currentLesson = this.getCurrentLessonIndex(course, completedLessons);
            return {
                ...course,
                progress: progress,
                completedLessons: completedLessons.length,
                currentLessonIndex: currentLesson,
                currentLesson: course.lessons[currentLesson] || null,
                isComplete: progress === 100
            };
        }).filter(c => c !== null);
    },

    /**
     * Get the index of the next uncompleted lesson
     */
    getCurrentLessonIndex(course, completedLessonIds) {
        if (!course.lessons || course.lessons.length === 0) return 0;
        const idx = course.lessons.findIndex(l => !completedLessonIds.includes(String(l.id)));
        return idx === -1 ? course.lessons.length - 1 : idx;
    },

    /**
     * Render continue learning cards for student dashboard
     */
    renderContinueLearning(containerId, limit = 3) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const enrolled = this.getEnrolledCourses()
            .filter(c => !c.isComplete)
            .slice(0, limit);

        if (enrolled.length === 0) {
            container.innerHTML = `
                <div class="no-items">
                    <p>No courses in progress</p>
                    <a href="courses.html" class="btn btn-primary btn-sm">Browse Courses</a>
                </div>
            `;
            return;
        }

        container.innerHTML = enrolled.map(course => {
            const lessonLabel = course.currentLesson
                ? `Up next: ${course.currentLesson.title}`
                : 'All lessons completed';

            return `
                <a href="learning.html?courseId=${course.id}&lessonId=${course.currentLesson ? course.currentLesson.id : 1}" 
                   class="continue-card" style="text-decoration:none;color:inherit;">
                    <div class="continue-card-image">
                        <img src="${course.image}" alt="${App.escapeHtml(course.title)}">
                    </div>
                    <div class="continue-card-info">
                        <h4>${App.escapeHtml(course.title)}</h4>
                        <span class="lesson-label">${App.escapeHtml(lessonLabel)}</span>
                        <div class="progress-bar">
                            <div class="progress-bar-fill" style="width: ${course.progress}%"></div>
                        </div>
                        <div class="progress-text">
                            <span>${course.progress}%</span>
                            <span>${course.completedLessons}/${course.lessons.length} lessons</span>
                        </div>
                    </div>
                </a>
            `;
        }).join('');
    },

    /**
     * Render stats cards for student dashboard
     */
    renderStatsCards() {
        const stats = this.getStudentStats();

        const enrolledEl = document.getElementById('statEnrolled');
        const completedEl = document.getElementById('statCompleted');
        const certEl = document.getElementById('statCertificates');
        const progressEl = document.getElementById('statOverallProgress');

        if (enrolledEl) enrolledEl.textContent = stats.enrolled;
        if (completedEl) completedEl.textContent = stats.completed;
        if (certEl) certEl.textContent = stats.certificates;
        if (progressEl) progressEl.textContent = stats.overallProgress + '%';

        // Update overall progress bar if exists
        const overallBar = document.getElementById('overallProgressBar');
        if (overallBar) overallBar.style.width = stats.overallProgress + '%';
    },

    /**
     * Render curriculum on course details page with progress
     */
    renderCurriculumWithProgress(courseId, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const course = App.getCourseById(courseId);
        if (!course) return;

        const completedIds = App.getLessonProgress(courseId);

        container.innerHTML = course.lessons.map((lesson, idx) => {
            const isComplete = completedIds.includes(String(lesson.id));
            const isCurrent = !isComplete && (idx === 0 || completedIds.includes(String(course.lessons[idx - 1].id)));
            let statusClass = 'locked';
            let statusIcon = '🔒';

            if (isComplete) {
                statusClass = 'completed';
                statusIcon = '✓';
            } else if (isCurrent || App.isEnrolled(courseId)) {
                statusClass = 'current';
                statusIcon = '▶';
            }

            return `
                <div class="curriculum-item ${statusClass}" data-lesson-id="${lesson.id}">
                    <div class="lesson-status">${statusIcon}</div>
                    <div class="lesson-info">
                        <h4>${App.escapeHtml(lesson.title)}</h4>
                        <span>Lesson ${idx + 1}${lesson.resources && lesson.resources.length > 0 ? ' · 📎 ' + lesson.resources.length + ' resources' : ''}</span>
                    </div>
                    <span class="lesson-duration">
                        ${isComplete ? 'Completed' : 'Video'}
                    </span>
                </div>
            `;
        }).join('');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Auto-render if elements exist
    if (document.getElementById('statEnrolled')) {
        Progress.renderStatsCards();
    }
    if (document.getElementById('continueLearningGrid')) {
        Progress.renderContinueLearning('continueLearningGrid');
    }
});