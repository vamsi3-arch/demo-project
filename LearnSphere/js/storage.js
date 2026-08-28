/* ============================================
   LOCALSTORAGE DATA PERSISTENCE MODULE
   ============================================ */

const Storage = {
  // 获取存储的数据
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.warn('Storage get error:', e);
      return null;
    }
  },

  // 设置存储的数据
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Storage set error:', e);
      return false;
    }
  },

  // 删除存储的数据
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  },

  // 获取用户数据
  getUser() {
    return this.get('elp_user') || {
      name: 'Alex Johnson',
      email: 'alex@example.com',
      avatar: 'https://picsum.photos/seed/user1/200/200.jpg',
      role: 'Student',
      joinDate: '2024-01-15',
      location: 'San Francisco, CA',
      bio: 'Passionate learner exploring web development and data science.',
      enrolledCourses: [1, 2, 4, 6],
      completedLessons: {
        1: [0, 1, 2],
        2: [0],
        4: [0, 1, 2, 3, 4],
        6: []
      },
      certificates: [4],
      achievements: ['first_course', 'fast_learner', 'week_streak'],
      wishlist: [3, 5, 8],
      bookmarks: [1, 7],
      notes: {}
    };
  },

  // 保存用户数据
  saveUser(user) {
    this.set('elp_user', user);
  },

  // 获取愿望清单
  getWishlist() {
    return this.getUser().wishlist || [];
  },

  // 切换愿望清单
  toggleWishlist(courseId) {
    const user = this.getUser();
    const idx = user.wishlist.indexOf(courseId);
    if (idx === -1) {
      user.wishlist.push(courseId);
    } else {
      user.wishlist.splice(idx, 1);
    }
    this.saveUser(user);
    return user.wishlist.includes(courseId);
  },

  // 判断是否在愿望清单中
  isInWishlist(courseId) {
    return this.getWishlist().includes(courseId);
  },

  // 获取书签
  getBookmarks() {
    return this.getUser().bookmarks || [];
  },

  // 切换书签
  toggleBookmark(courseId) {
    const user = this.getUser();
    const idx = user.bookmarks.indexOf(courseId);
    if (idx === -1) {
      user.bookmarks.push(courseId);
    } else {
      user.bookmarks.splice(idx, 1);
    }
    this.saveUser(user);
    return user.bookmarks.includes(courseId);
  },

  // 获取课程进度
  getCourseProgress(courseId) {
    const user = this.getUser();
    const completed = user.completedLessons[courseId] || [];
    const course = CoursesData ? CoursesData.find(c => c.id === courseId) : null;
    if (!course) return 0;
    const total = course.lessons.length;
    return total > 0 ? Math.round((completed.length / total) * 100) : 0;
  },

  // 标记课程完成
  markLessonComplete(courseId, lessonIndex) {
    const user = this.getUser();
    if (!user.completedLessons[courseId]) {
      user.completedLessons[courseId] = [];
    }
    const idx = user.completedLessons[courseId].indexOf(lessonIndex);
    if (idx === -1) {
      user.completedLessons[courseId].push(lessonIndex);
    } else {
      user.completedLessons[courseId].splice(idx, 1);
    }
    this.saveUser(user);
    return user.completedLessons[courseId].includes(lessonIndex);
  },

  // 检查课程是否已完成某课时
  isLessonComplete(courseId, lessonIndex) {
    const user = this.getUser();
    return (user.completedLessons[courseId] || []).includes(lessonIndex);
  },

  // 获取笔记
  getNotes(courseId, lessonIndex) {
    const user = this.getUser();
    const key = `${courseId}_${lessonIndex}`;
    return user.notes[key] || '';
  },

  // 保存笔记
  saveNotes(courseId, lessonIndex, text) {
    const user = this.getUser();
    const key = `${courseId}_${lessonIndex}`;
    user.notes[key] = text;
    this.saveUser(user);
  },

  // 获取最近查看的课程
  getRecentCourses() {
    return this.get('elp_recent_courses') || [1, 2, 4, 6, 3];
  },

  // 添加最近查看
  addRecentCourse(courseId) {
    let recent = this.getRecentCourses();
    recent = recent.filter(id => id !== courseId);
    recent.unshift(courseId);
    recent = recent.slice(0, 10);
    this.set('elp_recent_courses', recent);
  },

  // 获取主题设置
  getTheme() {
    return this.get('elp_theme') || 'light';
  },

  // 保存主题设置
  setTheme(theme) {
    this.set('elp_theme', theme);
  },

  // 检查是否已登录
  isLoggedIn() {
    return this.get('elp_logged_in') === true;
  },

  // 设置登录状态
  setLoggedIn(val) {
    this.set('elp_logged_in', val);
  },

  // 注册用户
  register(userData) {
    const users = this.get('elp_users') || [];
    // 检查邮箱是否已存在
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'Email already registered' };
    }
    users.push({
      ...userData,
      id: Date.now(),
      joinDate: new Date().toISOString().split('T')[0],
      enrolledCourses: [],
      completedLessons: {},
      certificates: [],
      achievements: [],
      wishlist: [],
      bookmarks: [],
      notes: {}
    });
    this.set('elp_users', users);
    return { success: true };
  },

  // 登录验证
  login(email, password) {
    const users = this.get('elp_users') || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      // 将用户数据存入当前会话
      this.saveUser(user);
      this.setLoggedIn(true);
      return { success: true, user };
    }
    return { success: false, message: 'Invalid email or password' };
  },

  // 登出
  logout() {
    this.setLoggedIn(false);
  }
};