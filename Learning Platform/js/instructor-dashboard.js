/* ============================================
   INSTRUCTOR-DASHBOARD.JS - Instructor Dashboard Logic
   ============================================ */

const InstructorDashboard = {
    currentTab: 'dashboard',
    editingCourseId: null,
    editingLessonList: [],
    editingQuizList: [],

    /**
     * Initialize instructor dashboard
     */
    init() {
        if (!App.requireRole('instructor')) return;

        this.setWelcomeMessage();
        this.initSidebar();
        this.initTabs();
        this.renderDashboardStats();
        this.renderMyCourses();
    },

    /**
     * Set welcome message
     */
    setWelcomeMessage() {
        const el = document.getElementById('instructorWelcome');
        if (el) {
            const user = App.getCurrentUser();
            el.textContent = `Welcome back, ${user.fullName}`;
        }
    },

    /**
     * Initialize sidebar
     */
    initSidebar() {
        const toggleBtn = document.getElementById('sidebarToggle');
        const sidebar = document.querySelector('.dashboard-sidebar');

        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });

            document.addEventListener('click', (e) => {
                if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
                    if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
                        sidebar.classList.remove('open');
                    }
                }
            });
        }

        // Set active link
        const currentPage = window.location.pathname.split('/').pop() || 'instructor-dashboard.html';
        document.querySelectorAll('.sidebar-link').forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (href === '#' && this.currentTab)) {
                link.classList.add('active');
            }
        });

        // Sidebar tab links
        document.querySelectorAll('[data-tab]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = link.dataset.tab;
                this.switchTab(tab);
                // Update active state
                document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                // Close sidebar on mobile
                if (window.innerWidth <= 768 && sidebar) {
                    sidebar.classList.remove('open');
                }
            });
        });
    },

    /**
     * Initialize tabs
     */
    initTabs() {
        const tabFromHash = window.location.hash.replace('#', '');
        if (tabFromHash && ['dashboard', 'courses', 'add-course', 'students', 'quizzes', 'resources', 'notifications', 'profile'].includes(tabFromHash)) {
            this.switchTab(tabFromHash);
        }
    },

    /**
     * Switch between dashboard tabs
     */
    switchTab(tab) {
        this.currentTab = tab;

        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));

        // Show selected tab
        const target = document.getElementById(`tab-${tab}`);
        if (target) target.classList.add('active');

        // Render tab-specific content
        switch (tab) {
            case 'dashboard':
                this.renderDashboardStats();
                break;
            case 'courses':
                this.renderMyCourses();
                break;
            case 'add-course':
                this.initAddCourseForm();
                break;
            case 'students':
                this.renderStudents();
                break;
            case 'quizzes':
                this.renderQuizzes();
                break;
            case 'profile':
                this.initProfileForm();
                break;
        }

        window.location.hash = tab;
    },

    /**
     * Render dashboard statistics
     */
    renderDashboardStats() {
        const myCourses = this.getMyCourses();
        const totalStudents = this.countTotalStudents(myCourses);
        const totalLessons = myCourses.reduce((sum, c) => sum + (c.lessons ? c.lessons.length : 0), 0);
        const totalQuizAttempts = this.countQuizAttempts(myCourses);

        const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };

        el('instStatCourses', myCourses.length);
        el('instStatStudents', totalStudents);
        el('instStatLessons', totalLessons);
        el('instStatQuizAttempts', totalQuizAttempts);
    },

    /**
     * Get instructor's courses (created + base courses by this instructor)
     */
    getMyCourses() {
        const user = App.getCurrentUser();
        if (!user) return [];

        const instructorCourses = Storage.get('lms_instructorCourses', []);
        const baseCourses = typeof COURSE_DATA !== 'undefined' ? COURSE_DATA.filter(c => c.instructorId === user.id) : [];

        return [...instructorCourses, ...baseCourses];
    },

    /**
     * Count total students across all instructor courses
     */
    countTotalStudents(courses) {
        const allEnrollments = Storage.get('lms_enrollments', {});
        let total = 0;
        courses.forEach(course => {
            Object.values(allEnrollments).forEach(enrolled => {
                if (enrolled.includes(String(course.id))) total++;
            });
        });
        return total;
    },

    /**
     * Count quiz attempts for instructor courses
     */
    countQuizAttempts(courses) {
        const allAttempts = Storage.get('lms_quizAttempts', {});
        let total = 0;
        courses.forEach(course => {
            Object.keys(allAttempts).forEach(key => {
                if (key.endsWith('_' + course.id)) {
                    total += allAttempts[key].length;
                }
            });
        });
        return total;
    },

    /**
     * Render my courses table
     */
    renderMyCourses() {
        const tbody = document.getElementById('myCoursesTableBody');
        if (!tbody) return;

        const courses = this.getMyCourses();

        if (courses.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center;padding:40px;color:var(--text-tertiary);">
                        No courses yet. Create your first course!
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = courses.map(course => `
            <tr>
                <td>
                    <div class="course-name">
                        <img src="${course.image}" alt="" class="course-thumb">
                        <span>${App.escapeHtml(course.title)}</span>
                    </div>
                </td>
                <td>${App.escapeHtml(course.category)}</td>
                <td>${course.lessons ? course.lessons.length : 0}</td>
                <td><span class="badge ${App.getDifficultyClass(course.difficulty)}">${course.difficulty}</span></td>
                <td>
                    <div class="table-actions">
                        <button class="btn btn-icon btn-ghost sm" onclick="InstructorDashboard.editCourse('${course.id}')" title="Edit" aria-label="Edit course">✏️</button>
                        <button class="btn btn-icon btn-ghost sm" onclick="InstructorDashboard.deleteCourse('${course.id}')" title="Delete" aria-label="Delete course" style="color:var(--danger);">🗑️</button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    /**
     * Render students list
     */
    renderStudents() {
        const container = document.getElementById('studentsList');
        if (!container) return;

        const courses = this.getMyCourses();
        const courseIds = courses.map(c => String(c.id));
        const allEnrollments = Storage.get('lms_enrollments', {});
        const allUsers = Storage.get('lms_users', []);

        // Find students enrolled in instructor's courses
        const studentMap = {};
        Object.entries(allEnrollments).forEach(([userId, enrolledIds]) => {
            const overlap = enrolledIds.filter(id => courseIds.includes(id));
            if (overlap.length > 0) {
                const user = allUsers.find(u => u.id === userId);
                if (user) {
                    studentMap[userId] = {
                        ...user,
                        enrolledCourses: overlap,
                        courseCount: overlap.length
                    };
                }
            }
        });

        const students = Object.values(studentMap);

        if (students.length === 0) {
            container.innerHTML = `
                <div class="no-items">
                    <p>No students enrolled in your courses yet.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = `
            <div class="course-table-wrapper">
                <table class="course-table">
                    <thead>
                        <tr>
                            <th>Student</th>
                            <th>Email</th>
                            <th>Courses Enrolled</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${students.map(s => `
                            <tr>
                                <td>
                                    <div class="flex gap-3" style="align-items:center;">
                                        <div class="student-avatar">${App.getInitials(s.fullName)}</div>
                                        <span>${App.escapeHtml(s.fullName)}</span>
                                    </div>
                                </td>
                                <td>${App.escapeHtml(s.email)}</td>
                                <td>${s.courseCount} course${s.courseCount !== 1 ? 's' : ''}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    },

    /**
     * Render quizzes overview
     */
    renderQuizzes() {
        const container = document.getElementById('quizzesList');
        if (!container) return;

        const courses = this.getMyCourses().filter(c => c.quiz && c.quiz.length > 0);

        if (courses.length === 0) {
            container.innerHTML = `
                <div class="no-items">
                    <p>No quizzes created. Add quiz questions when creating or editing a course.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = courses.map(course => {
            const attempts = this.countQuizAttempts([course]);
            return `
                <div class="activity-item">
                    <div class="activity-icon blue">📝</div>
                    <div class="activity-content">
                        <p><strong>${App.escapeHtml(course.title)}</strong> - ${course.quiz.length} questions</p>
                        <span class="activity-time">${attempts} attempt${attempts !== 1 ? 's' : ''}</span>
                    </div>
                </div>
            `;
        }).join('');
    },

    /**
     * Initialize add course form
     */
    initAddCourseForm() {
        const form = document.getElementById('addCourseForm');
        if (!form) return;

        // Reset form if not editing
        if (!this.editingCourseId) {
            form.reset();
            this.editingLessonList = [];
            this.editingQuizList = [];
            this.renderLessonEditor();
            this.renderQuizEditor();
        }

        // Remove old listeners by cloning
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);

        newForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveCourse(newForm);
        });

        // Add lesson button
        const addLessonBtn = document.getElementById('addLessonBtn');
        if (addLessonBtn) {
            addLessonBtn.addEventListener('click', () => this.addLessonRow());
        }

        // Add quiz question button
        const addQuizBtn = document.getElementById('addQuizBtn');
        if (addQuizBtn) {
            addQuizBtn.addEventListener('click', () => this.addQuizRow());
        }
    },

    /**
     * Render lesson editor rows
     */
    renderLessonEditor() {
        const container = document.getElementById('lessonEditorList');
        if (!container) return;

        if (this.editingLessonList.length === 0) {
            container.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.875rem;">No lessons added yet. Click "Add Lesson" to add one.</p>';
            return;
        }

        container.innerHTML = this.editingLessonList.map((lesson, idx) => `
            <div class="lesson-editor-item" data-idx="${idx}">
                <span class="drag-handle">⋮⋮</span>
                <span class="lesson-num">${idx + 1}</span>
                <div class="lesson-details">
                    <h4>${App.escapeHtml(lesson.title || 'Untitled Lesson')}</h4>
                    <span>YouTube ID: ${lesson.youtubeId || 'Not set'}${lesson.resources && lesson.resources.length > 0 ? ' · ' + lesson.resources.length + ' resource(s)' : ''}</span>
                </div>
                <button class="btn btn-icon btn-ghost sm" onclick="InstructorDashboard.removeLesson(${idx})" aria-label="Remove lesson" style="color:var(--danger);">✕</button>
            </div>
        `).join('');
    },

    /**
     * Add a lesson row to the editor
     */
    addLessonRow() {
        const title = prompt('Enter lesson title:');
        if (!title || !title.trim()) return;

        const youtubeId = prompt('Enter YouTube Video ID (e.g., qz0aGYrrlhU):') || '';
        const addResource = confirm('Add a resource to this lesson?');

        let resources = [];
        if (addResource) {
            const resName = prompt('Resource name:') || '';
            const resUrl = prompt('Resource URL (e.g., assets/resources/notes.txt):') || '';
            if (resName && resUrl) {
                resources.push({ name: resName, type: 'pdf', url: resUrl });
            }
        }

        this.editingLessonList.push({
            id: this.editingLessonList.length + 1,
            title: title.trim(),
            youtubeId: youtubeId.trim(),
            resources: resources
        });

        this.renderLessonEditor();
    },

    /**
     * Remove a lesson from the editor
     */
    removeLesson(idx) {
        this.editingLessonList.splice(idx, 1);
        this.renderLessonEditor();
    },

    /**
     * Render quiz editor rows
     */
    renderQuizEditor() {
        const container = document.getElementById('quizEditorList');
        if (!container) return;

        if (this.editingQuizList.length === 0) {
            container.innerHTML = '<p style="color:var(--text-tertiary);font-size:0.875rem;">No quiz questions added. Click "Add Question" to add one.</p>';
            return;
        }

        const letters = ['A', 'B', 'C', 'D'];

        container.innerHTML = this.editingQuizList.map((q, idx) => `
            <div class="quiz-editor-item">
                <div class="question-header">
                    <span class="question-num">${idx + 1}</span>
                    <span class="question-text">${App.escapeHtml(q.question)}</span>
                    <button class="btn btn-icon btn-ghost sm" onclick="InstructorDashboard.removeQuizQuestion(${idx})" aria-label="Remove question" style="color:var(--danger);">✕</button>
                </div>
                ${q.options.map((opt, oIdx) => `
                    <div class="quiz-option ${oIdx === q.correctIndex ? 'correct' : ''}">
                        <strong>${letters[oIdx]}.</strong> ${App.escapeHtml(opt)} ${oIdx === q.correctIndex ? '✓' : ''}
                    </div>
                `).join('')}
            </div>
        `).join('');
    },

    /**
     * Add a quiz question to the editor
     */
    addQuizRow() {
        const question = prompt('Enter the question:');
        if (!question || !question.trim()) return;

        const optA = prompt('Option A:') || '';
        const optB = prompt('Option B:') || '';
        const optC = prompt('Option C:') || '';
        const optD = prompt('Option D:') || '';

        if (!optA || !optB || !optC || !optD) {
            App.showToast('All 4 options are required', 'error');
            return;
        }

        const correctStr = prompt('Which is correct? Enter A, B, C, or D:').toUpperCase();
        const correctMap = { 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
        const correctIndex = correctMap[correctStr];

        if (correctIndex === undefined) {
            App.showToast('Invalid correct answer', 'error');
            return;
        }

        this.editingQuizList.push({
            id: this.editingQuizList.length + 1,
            question: question.trim(),
            options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
            correctIndex: correctIndex
        });

        this.renderQuizEditor();
    },

    /**
     * Remove a quiz question from the editor
     */
    removeQuizQuestion(idx) {
        this.editingQuizList.splice(idx, 1);
        this.renderQuizEditor();
    },

    /**
     * Save course (create or update)
     */
    saveCourse(form) {
        const title = form.querySelector('#courseTitle').value.trim();
        const category = form.querySelector('#courseCategory').value;
        const difficulty = form.querySelector('#courseDifficulty').value;
        const description = form.querySelector('#courseDescription').value.trim();

        if (!title) {
            App.showToast('Course title is required', 'error');
            return;
        }

        if (this.editingLessonList.length === 0) {
            App.showToast('Add at least one lesson', 'error');
            return;
        }

        const user = App.getCurrentUser();
        const instructorCourses = Storage.get('lms_instructorCourses', []);

        // Re-index lessons
        const lessons = this.editingLessonList.map((l, idx) => ({
            id: idx + 1,
            title: l.title,
            youtubeId: l.youtubeId,
            resources: l.resources || []
        }));

        const courseData = {
            id: this.editingCourseId || 'ic_' + App.generateId(),
            title: title,
            instructor: user.fullName,
            instructorId: user.id,
            category: category,
            rating: 0,
            reviews: 0,
            duration: `${lessons.length * 1} Hours`,
            totalLessons: lessons.length,
            difficulty: difficulty,
            image: `https://picsum.photos/seed/${this.editingCourseId || App.generateId()}/600/340`,
            description: description,
            whatYouLearn: [],
            lessons: lessons,
            quiz: this.editingQuizList.map((q, idx) => ({
                id: idx + 1,
                question: q.question,
                options: q.options,
                correctIndex: q.correctIndex
            }))
        };

        if (this.editingCourseId) {
            // Update existing
            const idx = instructorCourses.findIndex(c => String(c.id) === String(this.editingCourseId));
            if (idx > -1) {
                instructorCourses[idx] = courseData;
            }
            App.showToast('Course updated successfully!', 'success');
        } else {
            // Create new
            instructorCourses.push(courseData);
            App.showToast('Course created successfully!', 'success');
        }

        Storage.set('lms_instructorCourses', instructorCourses);

        // Reset and switch to courses tab
        this.editingCourseId = null;
        this.editingLessonList = [];
        this.editingQuizList = [];
        this.switchTab('courses');
    },

    /**
     * Edit an existing course
     */
    editCourse(courseId) {
        const instructorCourses = Storage.get('lms_instructorCourses', []);
        const course = instructorCourses.find(c => String(c.id) === String(courseId));

        if (!course) {
            App.showToast('Cannot edit this course (may be a built-in course)', 'warning');
            return;
        }

        this.editingCourseId = courseId;
        this.editingLessonList = course.lessons ? course.lessons.map(l => ({ ...l })) : [];
        this.editingQuizList = course.quiz ? course.quiz.map(q => ({ ...q })) : [];

        this.switchTab('add-course');

        // Fill form after tab switch
        setTimeout(() => {
            const form = document.getElementById('addCourseForm');
            if (form) {
                form.querySelector('#courseTitle').value = course.title || '';
                form.querySelector('#courseCategory').value = course.category || '';
                form.querySelector('#courseDifficulty').value = course.difficulty || 'Beginner';
                form.querySelector('#courseDescription').value = course.description || '';

                const formTitle = document.getElementById('addCourseFormTitle');
                if (formTitle) formTitle.textContent = 'Edit Course';

                this.renderLessonEditor();
                this.renderQuizEditor();
                this.initAddCourseForm();
            }
        }, 100);
    },

    /**
     * Delete a course
     */
    deleteCourse(courseId) {
        if (!confirm('Are you sure you want to delete this course? This cannot be undone.')) return;

        let instructorCourses = Storage.get('lms_instructorCourses', []);
        instructorCourses = instructorCourses.filter(c => String(c.id) !== String(courseId));
        Storage.set('lms_instructorCourses', instructorCourses);

        App.showToast('Course deleted', 'success');
        this.renderMyCourses();
        this.renderDashboardStats();
    },

    /**
     * Initialize profile form for instructor
     */
    initProfileForm() {
        const form = document.getElementById('instructorProfileForm');
        if (!form) return;

        const user = App.getCurrentUser();
        const profile = App.getProfile();

        form.querySelector('#profileName').value = profile?.fullName || user.fullName;
        form.querySelector('#profileEmail').value = user.email;
        form.querySelector('#profileBio').value = profile?.bio || '';
        form.querySelector('#profileAvatar').value = profile?.avatarUrl || '';
        form.querySelector('#profileJoined').value = new Date(user.joinDate).toLocaleDateString();

        // Remove old listener
        const newForm = form.cloneNode(true);
        form.parentNode.replaceChild(newForm, form);

        newForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = newForm.querySelector('#profileName').value.trim();
            const bio = newForm.querySelector('#profileBio').value.trim();
            const avatarUrl = newForm.querySelector('#profileAvatar').value.trim();

            if (!name) {
                App.showToast('Name is required', 'error');
                return;
            }

            App.saveProfile({
                fullName: name,
                bio: bio,
                avatarUrl: avatarUrl
            });

            App.updateNavbarAuth();
            App.showToast('Profile updated!', 'success');
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('instructorWelcome')) {
        InstructorDashboard.init();
    }
});