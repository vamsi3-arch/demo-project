/* ============================================
   AUTH.JS - Registration & Login Logic
   
   SECURITY NOTE: This uses LocalStorage for authentication 
   which is ONLY for frontend demonstration. NOT production-secure.
   ============================================ */

const Auth = {
    /**
     * Initialize auth page
     */
    init() {
        this.initPasswordToggles();
        
        // Determine which page we're on
        const registerForm = document.getElementById('registerForm');
        const loginForm = document.getElementById('loginForm');
        const forgotForm = document.getElementById('forgotForm');

        if (registerForm) {
            this.initRegistration(registerForm);
        }
        if (loginForm) {
            this.initLogin(loginForm);
        }
        if (forgotForm) {
            this.initForgotPassword(forgotForm);
        }
    },

    /**
     * Initialize show/hide password toggles
     */
    initPasswordToggles() {
        document.querySelectorAll('.password-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                const input = btn.previousElementSibling;
                if (input && (input.type === 'password' || input.type === 'text')) {
                    const isPassword = input.type === 'password';
                    input.type = isPassword ? 'text' : 'password';
                    btn.textContent = isPassword ? '🙈' : '👁️';
                    btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
                }
            });
        });
    },

    /**
     * Show form error message
     */
    showError(formGroup, message) {
        const errorEl = formGroup.querySelector('.form-error');
        const input = formGroup.querySelector('.form-input');
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.add('visible');
        }
        if (input) {
            input.style.borderColor = 'var(--danger)';
        }
    },

    /**
     * Clear form error message
     */
    clearError(formGroup) {
        const errorEl = formGroup.querySelector('.form-error');
        const input = formGroup.querySelector('.form-input');
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.remove('visible');
        }
        if (input) {
            input.style.borderColor = '';
        }
    },

    /**
     * Clear all errors in a form
     */
    clearAllErrors(form) {
        form.querySelectorAll('.form-group').forEach(fg => this.clearError(fg));
        const msg = form.querySelector('.auth-message');
        if (msg) {
            msg.className = 'auth-message';
            msg.style.display = 'none';
        }
    },

    /**
     * Show auth message
     */
    showMessage(form, message, type) {
        const msg = form.querySelector('.auth-message');
        if (msg) {
            msg.textContent = message;
            msg.className = `auth-message ${type}`;
            msg.style.display = 'block';
        }
    },

    /**
     * Validate email format
     */
    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    /**
     * Validate password strength (min 6 chars)
     */
    isValidPassword(password) {
        return password && password.length >= 6;
    },

    /**
     * Initialize Registration Form
     */
    initRegistration(form) {
        let selectedRole = 'student';

        // Role selector
        const roleOptions = form.querySelectorAll('.role-option');
        roleOptions.forEach(option => {
            option.addEventListener('click', () => {
                roleOptions.forEach(o => o.classList.remove('selected'));
                option.classList.add('selected');
                option.querySelector('input[type="radio"]').checked = true;
                selectedRole = option.dataset.role;
            });
        });

        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.clearAllErrors(form);

            const fullName = form.querySelector('#regFullName').value.trim();
            const email = form.querySelector('#regEmail').value.trim();
            const password = form.querySelector('#regPassword').value;
            const confirmPassword = form.querySelector('#regConfirmPassword').value;
            const terms = form.querySelector('#regTerms').checked;

            let hasError = false;

            // Validate full name
            if (!fullName) {
                this.showError(form.querySelector('#regFullName').closest('.form-group'), 'Full name is required');
                hasError = true;
            } else if (fullName.length < 2) {
                this.showError(form.querySelector('#regFullName').closest('.form-group'), 'Name must be at least 2 characters');
                hasError = true;
            }

            // Validate email
            if (!email) {
                this.showError(form.querySelector('#regEmail').closest('.form-group'), 'Email is required');
                hasError = true;
            } else if (!this.isValidEmail(email)) {
                this.showError(form.querySelector('#regEmail').closest('.form-group'), 'Please enter a valid email address');
                hasError = true;
            }

            // Validate password
            if (!password) {
                this.showError(form.querySelector('#regPassword').closest('.form-group'), 'Password is required');
                hasError = true;
            } else if (!this.isValidPassword(password)) {
                this.showError(form.querySelector('#regPassword').closest('.form-group'), 'Password must be at least 6 characters');
                hasError = true;
            }

            // Validate confirm password
            if (!confirmPassword) {
                this.showError(form.querySelector('#regConfirmPassword').closest('.form-group'), 'Please confirm your password');
                hasError = true;
            } else if (password !== confirmPassword) {
                this.showError(form.querySelector('#regConfirmPassword').closest('.form-group'), 'Passwords do not match');
                hasError = true;
            }

            // Validate terms
            if (!terms) {
                this.showMessage(form, 'Please agree to the Terms of Service', 'error');
                hasError = true;
            }

            if (hasError) return;

            // Check for duplicate email
            const users = Storage.get('lms_users', []);
            if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
                this.showError(form.querySelector('#regEmail').closest('.form-group'), 'An account with this email already exists');
                return;
            }

            // Create new user
            const newUser = {
                id: 'user_' + App.generateId(),
                fullName: fullName,
                email: email.toLowerCase(),
                password: password,
                role: selectedRole,
                joinDate: new Date().toISOString()
            };

            users.push(newUser);
            Storage.set('lms_users', users);

            // Show success message and redirect
            this.showMessage(form, 'Registration successful! Redirecting to login...', 'success');

            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        });

        // Clear errors on input
        form.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('input', () => {
                this.clearError(input.closest('.form-group'));
            });
        });
    },

    /**
     * Initialize Login Form
     */
    initLogin(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.clearAllErrors(form);

            const email = form.querySelector('#loginEmail').value.trim();
            const password = form.querySelector('#loginPassword').value;
            const remember = form.querySelector('#loginRemember') ? form.querySelector('#loginRemember').checked : false;

            let hasError = false;

            // Validate email
            if (!email) {
                this.showError(form.querySelector('#loginEmail').closest('.form-group'), 'Email is required');
                hasError = true;
            } else if (!this.isValidEmail(email)) {
                this.showError(form.querySelector('#loginEmail').closest('.form-group'), 'Please enter a valid email address');
                hasError = true;
            }

            // Validate password
            if (!password) {
                this.showError(form.querySelector('#loginPassword').closest('.form-group'), 'Password is required');
                hasError = true;
            }

            if (hasError) return;

            // Find user
            const users = Storage.get('lms_users', []);
            const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

            if (!user) {
                this.showMessage(form, 'No account found with this email address', 'error');
                return;
            }

            if (user.password !== password) {
                this.showMessage(form, 'Incorrect password. Please try again.', 'error');
                return;
            }

            // Login successful
            Storage.set('lms_currentUser', {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                joinDate: user.joinDate
            });

            // Initialize notifications for new user
            App.initDefaultNotifications();

            // Redirect based on role
            const redirectUrl = user.role === 'instructor' ? 'instructor-dashboard.html' : 'student-dashboard.html';

            this.showMessage(form, 'Login successful! Redirecting...', 'success');

            setTimeout(() => {
                window.location.href = redirectUrl;
            }, 1000);
        });

        // Clear errors on input
        form.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('input', () => {
                this.clearError(input.closest('.form-group'));
            });
        });

        // Show forgot password form
        const forgotLink = document.getElementById('showForgotPassword');
        const loginSection = document.getElementById('loginSection');
        const forgotSection = document.getElementById('forgotSection');

        if (forgotLink && forgotSection) {
            forgotLink.addEventListener('click', (e) => {
                e.preventDefault();
                if (loginSection) loginSection.style.display = 'none';
                forgotSection.style.display = 'block';
            });
        }

        const backToLogin = document.getElementById('backToLogin');
        if (backToLogin && loginSection && forgotSection) {
            backToLogin.addEventListener('click', (e) => {
                e.preventDefault();
                forgotSection.style.display = 'none';
                loginSection.style.display = 'block';
            });
        }
    },

    /**
     * Initialize Forgot Password Form (demo only)
     */
    initForgotPassword(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.clearAllErrors(form);

            const email = form.querySelector('#forgotEmail').value.trim();

            if (!email) {
                this.showError(form.querySelector('#forgotEmail').closest('.form-group'), 'Email is required');
                return;
            }

            if (!this.isValidEmail(email)) {
                this.showError(form.querySelector('#forgotEmail').closest('.form-group'), 'Please enter a valid email address');
                return;
            }

            // Demo: always show success (no real email sending)
            this.showMessage(form, 'If an account exists with this email, a password reset link has been sent. (Demo: No actual email is sent)', 'success');
        });
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    Auth.init();
});