/* ============================================
   CERTIFICATE.JS - Certificate Generation & Display
   ============================================ */

const Certificate = {
    cert: null,

    /**
     * Initialize certificate page
     */
    init() {
        if (!App.requireAuth()) return;

        const params = new URLSearchParams(window.location.search);
        const courseId = params.get('courseId');

        if (!courseId) {
            this.renderNotAvailable();
            return;
        }

        // Check if certificate requirements are met
        if (!App.isCourseComplete(courseId)) {
            this.renderNotAvailable('Complete all course lessons first.');
            return;
        }

        if (!App.hasPassedQuiz(courseId)) {
            const best = App.getBestQuizScore(courseId);
            this.renderNotAvailable(`Pass the course quiz with at least ${QUIZ_PASSING_SCORE}%. Your best score: ${best ? best.percentage + '%' : 'No attempt yet'}.`);
            return;
        }

        // Generate or retrieve certificate
        this.cert = App.generateCertificate(courseId);

        if (!this.cert) {
            this.renderNotAvailable('Could not generate certificate.');
            return;
        }

        this.renderCertificate();
    },

    /**
     * Render the certificate
     */
    renderCertificate() {
        const container = document.getElementById('certificateContainer');
        if (!container) return;

        container.innerHTML = `
            <div class="certificate-wrapper no-print" style="text-align:center;margin-bottom:2rem;">
                <h1 style="margin-bottom:0.5rem;">Certificate of Completion</h1>
                <p style="color:var(--text-secondary);">Congratulations on your achievement!</p>
                <div style="display:flex;gap:1rem;justify-content:center;margin-top:1rem;flex-wrap:wrap;">
                    <button class="btn btn-primary" onclick="Certificate.printCertificate()">🖨️ Print Certificate</button>
                    <button class="btn btn-outline" onclick="Certificate.downloadCertificate()">⬇️ Download as PDF</button>
                    <a href="student-dashboard.html" class="btn btn-ghost">← Back to Dashboard</a>
                </div>
            </div>
            <div class="certificate-wrapper" id="certificatePrintArea">
                <div class="certificate-inner">
                    <div class="cert-border">
                        <div class="cert-content">
                            <div class="cert-logo">LearnHub</div>
                            <div class="cert-title">CERTIFICATE OF COMPLETION</div>
                            <div class="cert-divider"></div>
                            <div class="cert-text">This certifies that</div>
                            <div class="cert-name">${App.escapeHtml(this.cert.studentName)}</div>
                            <div class="cert-text">has successfully completed</div>
                            <div class="cert-course">${App.escapeHtml(this.cert.courseName)}</div>
                            <div class="cert-details">
                                <div class="cert-detail">
                                    <span class="cert-detail-label">Date</span>
                                    <span class="cert-detail-value">${this.cert.dateFormatted}</span>
                                </div>
                                <div class="cert-detail">
                                    <span class="cert-detail-label">Certificate ID</span>
                                    <span class="cert-detail-value">${this.cert.id}</span>
                                </div>
                                <div class="cert-detail">
                                    <span class="cert-detail-label">Instructor</span>
                                    <span class="cert-detail-value">${App.escapeHtml(this.cert.instructorName)}</span>
                                </div>
                            </div>
                            <div class="cert-signatures">
                                <div class="cert-signature">
                                    <div class="cert-sig-line"></div>
                                    <span>Program Director</span>
                                </div>
                                <div class="cert-seal">🎓</div>
                                <div class="cert-signature">
                                    <div class="cert-sig-line"></div>
                                    <span>${App.escapeHtml(this.cert.instructorName)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Inject certificate styles if not already present
        this.injectStyles();
    },

    /**
     * Inject certificate-specific styles
     */
    injectStyles() {
        if (document.getElementById('certStyles')) return;

        const style = document.createElement('style');
        style.id = 'certStyles';
        style.textContent = `
            .certificate-wrapper {
                display: flex;
                justify-content: center;
                padding: 20px;
            }
            .certificate-inner {
                width: 100%;
                max-width: 900px;
                background: linear-gradient(135deg, #fefce8 0%, #fff 30%, #fefce8 100%);
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            }
            [data-theme="dark"] .certificate-inner {
                background: linear-gradient(135deg, #1c1917 0%, #292524 30%, #1c1917 100%);
            }
            .cert-border {
                margin: 16px;
                border: 3px solid #b45309;
                border-radius: 4px;
                padding: 48px 40px;
                position: relative;
            }
            [data-theme="dark"] .cert-border {
                border-color: #d97706;
            }
            .cert-border::before {
                content: '';
                position: absolute;
                top: 6px;
                left: 6px;
                right: 6px;
                bottom: 6px;
                border: 1px solid #d97706;
                border-radius: 2px;
                pointer-events: none;
            }
            .cert-content {
                text-align: center;
            }
            .cert-logo {
                font-size: 1.75rem;
                font-weight: 800;
                color: #b45309;
                margin-bottom: 16px;
                letter-spacing: 2px;
            }
            [data-theme="dark"] .cert-logo {
                color: #fbbf24;
            }
            .cert-title {
                font-size: 2rem;
                font-weight: 700;
                color: #1c1917;
                letter-spacing: 4px;
                text-transform: uppercase;
                margin-bottom: 16px;
            }
            [data-theme="dark"] .cert-title {
                color: #fef3c7;
            }
            .cert-divider {
                width: 120px;
                height: 3px;
                background: linear-gradient(to right, transparent, #b45309, transparent);
                margin: 0 auto 24px;
            }
            [data-theme="dark"] .cert-divider {
                background: linear-gradient(to right, transparent, #d97706, transparent);
            }
            .cert-text {
                font-size: 1.0625rem;
                color: #57534e;
                margin: 12px 0;
                font-style: italic;
            }
            [data-theme="dark"] .cert-text {
                color: #a8a29e;
            }
            .cert-name {
                font-size: 2.5rem;
                font-weight: 800;
                color: #0f172a;
                margin: 16px 0;
                padding: 8px 20px;
                border-bottom: 3px solid #b45309;
                display: inline-block;
            }
            [data-theme="dark"] .cert-name {
                color: #f5f5f4;
                border-bottom-color: #d97706;
            }
            .cert-course {
                font-size: 1.5rem;
                font-weight: 600;
                color: #1c1917;
                margin: 16px 0;
            }
            [data-theme="dark"] .cert-course {
                color: #e7e5e4;
            }
            .cert-details {
                display: flex;
                justify-content: center;
                gap: 48px;
                margin: 32px 0;
                flex-wrap: wrap;
            }
            .cert-detail {
                display: flex;
                flex-direction: column;
                align-items: center;
            }
            .cert-detail-label {
                font-size: 0.75rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                color: #78716c;
                margin-bottom: 4px;
            }
            [data-theme="dark"] .cert-detail-label {
                color: #a8a29e;
            }
            .cert-detail-value {
                font-size: 0.9375rem;
                font-weight: 600;
                color: #1c1917;
            }
            [data-theme="dark"] .cert-detail-value {
                color: #e7e5e4;
            }
            .cert-signatures {
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                margin-top: 48px;
                padding: 0 20px;
            }
            .cert-signature {
                text-align: center;
                flex: 1;
            }
            .cert-signature span {
                font-size: 0.8125rem;
                color: #57534e;
                font-weight: 500;
            }
            [data-theme="dark"] .cert-signature span {
                color: #a8a29e;
            }
            .cert-sig-line {
                width: 160px;
                height: 1px;
                background-color: #1c1917;
                margin: 0 auto 8px;
            }
            [data-theme="dark"] .cert-sig-line {
                background-color: #78716c;
            }
            .cert-seal {
                font-size: 3.5rem;
                margin-bottom: 16px;
            }

            @media print {
                body {
                    background: white !important;
                }
                .certificate-wrapper {
                    padding: 0 !important;
                }
                .certificate-inner {
                    box-shadow: none !important;
                    max-width: 100% !important;
                }
                .cert-border {
                    border-color: #b45309 !important;
                }
                .cert-logo, .cert-title, .cert-name, .cert-course {
                    color: #1c1917 !important;
                }
                .cert-text, .cert-detail-label, .cert-signature span {
                    color: #57534e !important;
                }
                .cert-sig-line {
                    background-color: #1c1917 !important;
                }
            }

            @media (max-width: 600px) {
                .cert-border {
                    padding: 32px 20px;
                }
                .cert-title {
                    font-size: 1.25rem;
                    letter-spacing: 2px;
                }
                .cert-name {
                    font-size: 1.75rem;
                }
                .cert-course {
                    font-size: 1.125rem;
                }
                .cert-details {
                    gap: 24px;
                }
                .cert-signatures {
                    flex-direction: column;
                    align-items: center;
                    gap: 24px;
                }
            }
        `;
        document.head.appendChild(style);
    },

    /**
     * Print the certificate using browser print
     */
    printCertificate() {
        window.print();
    },

    /**
     * Download certificate as PDF
     * Uses browser print-to-PDF (no external library required).
     * For a more advanced solution, you could integrate html2pdf.js:
     *   <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
     * Then use: html2pdf().from(element).save('certificate.pdf');
     */
    downloadCertificate() {
        // Check if html2pdf is available
        if (typeof html2pdf !== 'undefined') {
            const element = document.getElementById('certificatePrintArea');
            const opt = {
                margin: 10,
                filename: `certificate-${this.cert.id}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }
            };
            html2pdf().set(opt).from(element).save();
            App.showToast('PDF downloaded!', 'success');
        } else {
            // Fallback: use print dialog (user can choose "Save as PDF")
            App.showToast('Opening print dialog. Choose "Save as PDF" as the destination.', 'info', 4000);
            setTimeout(() => window.print(), 500);
        }
    },

    /**
     * Render not available state
     */
    renderNotAvailable(reason = 'Certificate requirements not met.') {
        const container = document.getElementById('certificateContainer');
        if (!container) return;

        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📜</div>
                <h3>Certificate Not Available</h3>
                <p>${reason}</p>
                <a href="courses.html" class="btn btn-primary">Browse Courses</a>
            </div>
        `;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('certificateContainer')) {
        Certificate.init();
    }
});