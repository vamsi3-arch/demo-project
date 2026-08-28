/* ============================================
   QUIZ.JS - Quiz System Logic
   ============================================ */

const Quiz = {
    course: null,
    questions: [],
    currentQuestion: 0,
    answers: [],
    submitted: false,

    /**
     * Initialize quiz page
     */
    init() {
        if (!App.requireAuth()) return;

        const params = new URLSearchParams(window.location.search);
        const courseId = params.get('courseId');

        if (!courseId) {
            window.location.href = 'courses.html';
            return;
        }

        this.course = App.getCourseById(courseId);
        if (!this.course || !this.course.quiz || this.course.quiz.length === 0) {
            this.renderNoQuiz();
            return;
        }

        // Check if course is complete
        const courseComplete = App.isCourseComplete(courseId);
        const hasPreviousAttempt = App.getQuizAttempts(courseId).length > 0;

        if (!courseComplete && !hasPreviousAttempt) {
            this.renderLocked();
            return;
        }

        this.questions = [...this.course.quiz];
        this.answers = new Array(this.questions.length).fill(-1);
        this.currentQuestion = 0;
        this.submitted = false;

        this.renderQuiz();
        this.renderDots();
    },

    /**
     * Render quiz not available state
     */
    renderNoQuiz() {
        const container = document.querySelector('.quiz-page');
        if (!container) return;

        container.innerHTML = `
            <div class="quiz-locked">
                <div class="quiz-locked-icon">📝</div>
                <h2>No Quiz Available</h2>
                <p>This course does not have a quiz yet.</p>
                <a href="courses.html" class="btn btn-primary">Back to Courses</a>
            </div>
        `;
    },

    /**
     * Render locked state (lessons not complete)
     */
    renderLocked() {
        const container = document.querySelector('.quiz-page');
        if (!container) return;

        const progress = App.getCourseProgress(this.course.id);
        const completed = App.getLessonProgress(this.course.id).length;
        const total = this.course.lessons.length;

        container.innerHTML = `
            <div class="quiz-locked">
                <div class="quiz-locked-icon">🔒</div>
                <h2>Quiz Locked</h2>
                <p>Complete all course lessons before taking the quiz.</p>
                <p style="margin-bottom:1.5rem;"><strong>${completed}/${total}</strong> lessons completed (${progress}%)</p>
                <a href="learning.html?courseId=${this.course.id}" class="btn btn-primary">Continue Learning</a>
            </div>
        `;
    },

    /**
     * Render the quiz interface
     */
    renderQuiz() {
        // Set header info
        const headerTitle = document.getElementById('quizCourseName');
        if (headerTitle) headerTitle.textContent = this.course.title;

        const headerDesc = document.getElementById('quizDescription');
        if (headerDesc) {
            headerDesc.textContent = `${this.questions.length} questions · ${QUIZ_PASSING_SCORE}% passing score`;
        }

        this.renderQuestion();
        this.renderDots();
        this.updateProgress();
    },

    /**
     * Render current question
     */
    renderQuestion() {
        const q = this.questions[this.currentQuestion];
        const container = document.getElementById('quizQuestionArea');
        if (!container) return;

        const letters = ['A', 'B', 'C', 'D'];
        const selectedAnswer = this.answers[this.currentQuestion];

        container.innerHTML = `
            <div class="quiz-question-number">Question ${this.currentQuestion + 1} of ${this.questions.length}</div>
            <div class="quiz-question-text">${App.escapeHtml(q.question)}</div>
            <div class="quiz-options">
                ${q.options.map((opt, idx) => `
                    <div class="quiz-option ${selectedAnswer === idx ? 'selected' : ''} ${this.submitted ? this.getOptionClass(idx, q.correctIndex) : ''}" 
                         data-index="${idx}" 
                         role="button" 
                         tabindex="0"
                         aria-label="Option ${letters[idx]}: ${App.escapeHtml(opt)}">
                        <span class="option-letter">${letters[idx]}</span>
                        <span class="option-text">${App.escapeHtml(opt)}</span>
                        <span class="option-icon">${this.submitted ? this.getOptionIcon(idx, q.correctIndex) : ''}</span>
                    </div>
                `).join('')}
            </div>
            <div class="quiz-nav">
                <button class="btn btn-outline" id="quizPrevBtn" ${this.currentQuestion === 0 ? 'disabled' : ''}>
                    ← Previous
                </button>
                <div class="quiz-question-dots" id="quizDots"></div>
                ${this.currentQuestion === this.questions.length - 1 && !this.submitted ? `
                    <button class="btn btn-primary" id="quizSubmitBtn">Submit Quiz</button>
                ` : this.submitted ? `
                    <div></div>
                ` : `
                    <button class="btn btn-primary" id="quizNextBtn" ${this.currentQuestion === this.questions.length - 1 ? 'disabled' : ''}>
                        Next →
                    </button>
                `}
            </div>
        `;

        // Attach event handlers
        if (!this.submitted) {
            container.querySelectorAll('.quiz-option').forEach(opt => {
                const handler = () => {
                    const idx = parseInt(opt.dataset.index);
                    this.selectAnswer(idx);
                };
                opt.addEventListener('click', handler);
                opt.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handler();
                    }
                });
            });
        }

        const prevBtn = document.getElementById('quizPrevBtn');
        const nextBtn = document.getElementById('quizNextBtn');
        const submitBtn = document.getElementById('quizSubmitBtn');

        if (prevBtn) prevBtn.addEventListener('click', () => this.goToQuestion(this.currentQuestion - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => this.goToQuestion(this.currentQuestion + 1));
        if (submitBtn) submitBtn.addEventListener('click', () => this.submitQuiz());

        this.renderDots();
        this.updateProgress();
    },

    /**
     * Select an answer for the current question
     */
    selectAnswer(index) {
        if (this.submitted) return;
        this.answers[this.currentQuestion] = index;
        this.renderQuestion();
    },

    /**
     * Navigate to a specific question
     */
    goToQuestion(index) {
        if (index < 0 || index >= this.questions.length) return;
        this.currentQuestion = index;
        this.renderQuestion();
    },

    /**
     * Render question navigation dots
     */
    renderDots() {
        const dotsContainer = document.getElementById('quizDots');
        if (!dotsContainer) return;

        dotsContainer.innerHTML = this.questions.map((_, idx) => {
            let dotClass = '';
            if (this.submitted) {
                const isCorrect = this.answers[idx] === this.questions[idx].correctIndex;
                dotClass = isCorrect ? 'correct-dot' : (this.answers[idx] !== -1 ? 'incorrect-dot' : '');
            } else {
                if (idx === this.currentQuestion) dotClass = 'active';
                else if (this.answers[idx] !== -1) dotClass = 'answered';
            }

            return `<button class="quiz-dot ${dotClass}" data-index="${idx}" aria-label="Go to question ${idx + 1}">${idx + 1}</button>`;
        }).join('');

        dotsContainer.querySelectorAll('.quiz-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                this.goToQuestion(parseInt(dot.dataset.index));
            });
        });
    },

    /**
     * Update quiz progress bar
     */
    updateProgress() {
        const answered = this.answers.filter(a => a !== -1).length;
        const info = document.getElementById('quizProgressInfo');
        const barFill = document.querySelector('.quiz-progress-bar .progress-bar-fill');

        if (info) info.textContent = `${answered} of ${this.questions.length} answered`;
        if (barFill) barFill.style.width = ((answered / this.questions.length) * 100) + '%';
    },

    /**
     * Submit the quiz
     */
    submitQuiz() {
        const unanswered = this.answers.filter(a => a === -1).length;
        if (unanswered > 0) {
            if (!confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) {
                return;
            }
        }

        this.submitted = true;

        // Calculate score
        let correct = 0;
        this.questions.forEach((q, idx) => {
            if (this.answers[idx] === q.correctIndex) correct++;
        });

        const percentage = Math.round((correct / this.questions.length) * 100);
        const passed = percentage >= QUIZ_PASSING_SCORE;

        // Save attempt
        App.saveQuizAttempt(this.course.id, correct, this.questions.length, percentage);

        // Render results
        this.renderResults(correct, this.questions.length, percentage, passed);
    },

    /**
     * Get CSS class for an option after submission
     */
    getOptionClass(optionIdx, correctIdx) {
        if (optionIdx === correctIdx) return 'correct';
        if (this.answers[this.currentQuestion] === optionIdx && optionIdx !== correctIdx) return 'incorrect';
        return '';
    },

    /**
     * Get icon for an option after submission
     */
    getOptionIcon(optionIdx, correctIdx) {
        if (optionIdx === correctIdx) return '✓';
        if (this.answers[this.currentQuestion] === optionIdx && optionIdx !== correctIdx) return '✗';
        return '';
    },

    /**
     * Render quiz results
     */
    renderResults(score, total, percentage, passed) {
        const container = document.getElementById('quizQuestionArea');
        if (!container) return;

        container.innerHTML = `
            <div class="quiz-results">
                <div class="quiz-results-icon">${passed ? '🎉' : '😔'}</div>
                <h2>${passed ? 'Congratulations!' : 'Keep Trying!'}</h2>
                <p class="result-subtitle">${passed ? 'You passed the quiz!' : 'You need ' + QUIZ_PASSING_SCORE + '% to pass. Review the material and try again.'}</p>
                
                <div class="quiz-score-display">
                    <div class="score-item">
                        <div class="score-value ${passed ? 'pass' : 'fail'}">${score}/${total}</div>
                        <div class="score-label">Correct Answers</div>
                    </div>
                    <div class="score-item">
                        <div class="score-value ${passed ? 'pass' : 'fail'}">${percentage}%</div>
                        <div class="score-label">Percentage</div>
                    </div>
                    <div class="score-item">
                        <div class="score-value" style="color:${passed ? 'var(--success)' : 'var(--danger)'}">${passed ? 'PASSED' : 'FAILED'}</div>
                        <div class="score-label">Status (${QUIZ_PASSING_SCORE}% required)</div>
                    </div>
                </div>

                <div class="quiz-results-actions">
                    <button class="btn btn-outline" onclick="Quiz.reviewAnswers()">Review Answers</button>
                    ${!passed ? `<button class="btn btn-primary" onclick="Quiz.retakeQuiz()">Retake Quiz</button>` : ''}
                    ${passed ? `<a href="certificate.html?courseId=${this.course.id}" class="btn btn-primary">View Certificate</a>` : ''}
                    <a href="learning.html?courseId=${this.course.id}" class="btn btn-ghost">Back to Course</a>
                </div>

                <div id="quizReviewArea"></div>
            </div>
        `;

        // Update dots to show correct/incorrect
        this.renderDots();

        // Update progress to show completed
        const info = document.getElementById('quizProgressInfo');
        if (info) info.textContent = 'Quiz completed';
        const barFill = document.querySelector('.quiz-progress-bar .progress-bar-fill');
        if (barFill) barFill.style.width = '100%';
    },

    /**
     * Review all answers
     */
    reviewAnswers() {
        const reviewArea = document.getElementById('quizReviewArea');
        if (!reviewArea) return;

        const letters = ['A', 'B', 'C', 'D'];

        reviewArea.innerHTML = `
            <div class="quiz-review">
                <h3>Answer Review</h3>
                ${this.questions.map((q, qIdx) => {
                    const userAnswer = this.answers[qIdx];
                    const isCorrect = userAnswer === q.correctIndex;

                    return `
                        <div class="review-question ${isCorrect ? 'correct-review' : 'incorrect-review'}">
                            <div class="rq-header">
                                <span class="rq-number">${isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
                            </div>
                            <div class="rq-text">${qIdx + 1}. ${App.escapeHtml(q.question)}</div>
                            <div class="rq-options">
                                ${q.options.map((opt, oIdx) => {
                                    let optClass = '';
                                    if (oIdx === q.correctIndex) optClass = 'correct-answer';
                                    if (oIdx === userAnswer && oIdx !== q.correctIndex) optClass = 'user-incorrect';
                                    if (oIdx === userAnswer && oIdx === q.correctIndex) optClass = 'user-correct';

                                    let prefix = '';
                                    if (oIdx === userAnswer) prefix = 'Your answer: ';
                                    if (oIdx === q.correctIndex && userAnswer !== q.correctIndex) prefix = 'Correct answer: ';

                                    return `
                                        <div class="rq-option ${optClass}">
                                            <strong>${letters[oIdx]}.</strong> ${prefix}${App.escapeHtml(opt)}
                                        </div>
                                    `;
                                }).join('')}
                                ${userAnswer === -1 ? '<div class="rq-option" style="color:var(--text-tertiary);font-style:italic;">Not answered</div>' : ''}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        reviewArea.scrollIntoView({ behavior: 'smooth' });
    },

    /**
     * Retake the quiz
     */
    retakeQuiz() {
        this.answers = new Array(this.questions.length).fill(-1);
        this.currentQuestion = 0;
        this.submitted = false;
        this.renderQuestion();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('quizQuestionArea')) {
        Quiz.init();
    }
});