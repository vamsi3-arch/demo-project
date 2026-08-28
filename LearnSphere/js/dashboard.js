/* ============================================
   DASHBOARD MODULE
   ============================================ */

const Dashboard = {
  init() {
    this.renderWelcomeBanner();
    this.renderQuickStats();
    this.renderContinueLearning();
    this.renderAchievements();
    this.renderUpcomingLessons();
    this.renderLearningChart();
    this.startCountdown();
  },

  renderWelcomeBanner() {
    const user = Storage.getUser();
    const el = document.querySelector('.welcome-banner');
    if (!el) return;

    const hour = new Date().getHours();
    let greeting = 'Good morning';
    if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
    if (hour >= 17) greeting = 'Good evening';

    el.querySelector('h2').textContent = `${greeting}, ${user.name.split(' ')[0]}!`;
    el.querySelector('p').textContent = 'Continue your learning journey. You\'re making great progress!';
  },

  renderQuickStats() {
    const user = Storage.getUser();
    const el = document.querySelector('.quick-stats');
    if (!el) return;

    const enrolled = user.enrolledCourses.length;
    const completed = user.certificates.length;
    const inProgress = enrolled - completed;
    const totalHours = enrolled * 12; // 模拟数据

    el.innerHTML = `
      <div class="quick-stat-card glass-card">
        <div class="stat-icon" style="background: var(--primary-50); color: var(--primary-500);">&#128218;</div>
        <div>
          <div class="stat-value">${enrolled}</div>
          <div class="stat-label">Enrolled Courses</div>
        </div>
      </div>
      <div class="quick-stat-card glass-card">
        <div class="stat-icon" style="background: var(--success-light); color: var(--success);">&#9989;</div>
        <div>
          <div class="stat-value">${completed}</div>
          <div class="stat-label">Completed</div>
        </div>
      </div>
      <div class="quick-stat-card glass-card">
        <div class="stat-icon" style="background: var(--warning-light); color: var(--warning);">&#9201;</div>
        <div>
          <div class="stat-value">${inProgress}</div>
          <div class="stat-label">In Progress</div>
        </div>
      </div>
      <div class="quick-stat-card glass-card">
        <div class="stat-icon" style="background: var(--secondary-50); color: var(--secondary-500);">&#9200;</div>
        <div>
          <div class="stat-value">${totalHours}h</div>
          <div class="stat-label">Learning Hours</div>
        </div>
      </div>
    `;
  },

  renderContinueLearning() {
    const user = Storage.getUser();
    const el = document.querySelector('.continue-learning-grid');
    if (!el) return;

    const inProgress = user.enrolledCourses
      .map(id => CoursesData.find(c => c.id === id))
      .filter(c => c && !user.certificates.includes(c.id))
      .slice(0, 4);

    if (inProgress.length === 0) {
      el.innerHTML = '<p style="text-align:center; color: var(--text-tertiary); grid-column: 1/-1; padding: 40px;">No courses in progress. <a href="courses.html">Browse courses</a> to start learning.</p>';
      return;
    }

    el.innerHTML = inProgress.map(course => {
      const progress = Storage.getCourseProgress(course.id);
      const completedLessons = (user.completedLessons[course.id] || []).length;
      const totalLessons = course.lessons.length;
      const nextLesson = course.lessons[completedLessons] || course.lessons[0];

      return `
        <a href="learn.html?id=${course.id}" class="continue-card glass-card" style="text-decoration:none;">
          <img class="course-thumb" src="${course.image}" alt="${course.title}" loading="lazy">
          <div class="course-info">
            <h4>${course.title}</h4>
            <div class="instructor">${course.instructor}</div>
            <div class="progress-info">
              <span>${completedLessons}/${totalLessons} lessons</span>
              <span>${progress}%</span>
            </div>
            <div class="progress-bar progress-bar-sm">
              <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <div style="font-size: 0.78rem; color: var(--primary-500); margin-top: 8px; font-weight: 600;">
              Next: ${nextLesson ? nextLesson.title : 'Course complete!'}
            </div>
          </div>
        </a>
      `;
    }).join('');
  },

  renderAchievements() {
    const user = Storage.getUser();
    const el = document.querySelector('.achievements-grid');
    if (!el) return;

    const allAchievements = [
      { id: 'first_course', name: 'First Steps', desc: 'Enrolled in your first course', icon: '&#127942;', bg: '#fef3c7', color: '#d97706' },
      { id: 'fast_learner', name: 'Fast Learner', desc: 'Complete 5 lessons in one day', icon: '&#9889;', bg: '#dbeafe', color: '#2563eb' },
      { id: 'week_streak', name: 'Week Streak', desc: 'Learn 7 days in a row', icon: '&#128293;', bg: '#fee2e2', color: '#ef4444' },
      { id: 'first_cert', name: 'Certified', desc: 'Earn your first certificate', icon: '&#127891;', bg: '#d1fae5', color: '#10b981' },
      { id: 'social', name: 'Social Butterfly', desc: 'Share 3 courses with friends', icon: '&#128241;', bg: '#ede9fe', color: '#7c3aed' },
      { id: 'reviewer', name: 'Reviewer', desc: 'Write 5 course reviews', icon: '&#9997;', bg: '#cffafe', color: '#06b6d4' },
      { id: 'completionist', name: 'Completionist', desc: 'Complete 3 full courses', icon: '&#127775;', bg: '#fdf2f8', color: '#ec4899' },
      { id: 'night_owl', name: 'Night Owl', desc: 'Study past midnight 5 times', icon: '&#129409;', bg: '#f5f3ff', color: '#8b5cf6' }
    ];

    el.innerHTML = allAchievements.map(a => {
      const unlocked = user.achievements.includes(a.id);
      return `
        <div class="achievement-badge ${unlocked ? '' : 'locked'}">
          <div class="badge-icon" style="background: ${a.bg}; color: ${a.color};">${a.icon}</div>
          <div>
            <div class="badge-name">${a.name}</div>
            <div class="badge-desc">${a.desc}</div>
          </div>
        </div>
      `;
    }).join('');
  },

  renderUpcomingLessons() {
    const user = Storage.getUser();
    const el = document.querySelector('.upcoming-list');
    if (!el) return;

    const upcoming = user.enrolledCourses.slice(0, 4).map(id => {
      const course = CoursesData.find(c => c.id === id);
      if (!course) return null;
      const completed = (user.completedLessons[id] || []).length;
      const next = course.lessons[completed];
      if (!next) return null;
      return { ...next, courseName: course.title, courseId: course.id };
    }).filter(Boolean);

    if (upcoming.length === 0) {
      el.innerHTML = '<p style="text-align:center; color: var(--text-tertiary); padding: 20px;">No upcoming lessons.</p>';
      return;
    }

    el.innerHTML = upcoming.map((lesson, i) => `
      <a href="learn.html?id=${lesson.courseId}" class="upcoming-item" style="text-decoration:none;">
        <div class="time">Today</div>
        <div class="lesson-info">
          <div class="title">${lesson.title}</div>
          <div class="course">${lesson.courseName} · ${lesson.duration}</div>
        </div>
        <span style="color: var(--primary-500); font-size: 1.2rem;">&#8250;</span>
      </a>
    `).join('');
  },

  renderLearningChart() {
    const el = document.querySelector('.learning-stats-chart');
    if (!el) return;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const data = [45, 30, 60, 25, 80, 55, 0]; // 模拟每周学习分钟数
    const maxVal = Math.max(...data, 1);

    const today = new Date().getDay(); // 0=Sun, 1=Mon...
    const todayIdx = today === 0 ? 6 : today - 1;

    el.innerHTML = data.map((val, i) => `
      <div class="day-bar ${i > todayIdx ? 'inactive' : ''}" style="height: ${(val / maxVal) * 100}%;" data-tooltip="${val} min">
        <span class="day-label">${days[i]}</span>
      </div>
    `).join('');

    // 设置容器底部间距
    el.style.paddingBottom = '28px';
  },

  startCountdown() {
    const el = document.querySelector('.countdown');
    if (!el) return;

    // 计算到今天结束的倒计时
    function update() {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59, 999);
      const diff = endOfDay - now;

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      el.innerHTML = `
        <div class="countdown-item">
          <div class="count">${String(hours).padStart(2, '0')}</div>
          <div class="unit">Hours</div>
        </div>
        <div class="countdown-item">
          <div class="count">${String(minutes).padStart(2, '0')}</div>
          <div class="unit">Min</div>
        </div>
        <div class="countdown-item">
          <div class="count">${String(seconds).padStart(2, '0')}</div>
          <div class="unit">Sec</div>
        </div>
      `;
    }

    update();
    setInterval(update, 1000);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.dashboard-grid') || document.querySelector('.quick-stats')) {
    Dashboard.init();
  }
});