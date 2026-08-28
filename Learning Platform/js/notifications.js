/* ============================================
   NOTIFICATIONS.JS - Notifications Page Logic
   ============================================ */

const Notifications = {
    /**
     * Initialize notifications page
     */
    init() {
        if (!App.requireAuth()) return;
        this.renderNotificationsPage();
    },

    /**
     * Render the full notifications page
     */
    renderNotificationsPage() {
        const list = document.getElementById('notificationsListPage');
        const countEl = document.getElementById('notifPageCount');
        if (!list) return;

        const userId = App.getCurrentUserId();
        const all = Storage.get('lms_notifications', {});
        const notifs = (userId && all[userId]) ? all[userId] : [];

        if (countEl) {
            countEl.textContent = notifs.length;
        }

        if (notifs.length === 0) {
            list.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">🔔</div>
                    <h3>No Notifications</h3>
                    <p>You're all caught up! Notifications about your courses will appear here.</p>
                </div>
            `;
            return;
        }

        list.innerHTML = notifs.map(n => `
            <div class="notification-item ${n.read ? '' : 'unread'}" data-id="${n.id}" style="background-color:var(--bg-card);border:1px solid var(--border-color);border-radius:var(--radius-lg);margin-bottom:0.75rem;padding:16px 20px;cursor:pointer;transition:all var(--transition);">
                <div class="notif-icon">${n.icon || '🔔'}</div>
                <div class="notif-content">
                    <div class="notif-text">${App.escapeHtml(n.text)}</div>
                    <div class="notif-time">${App.timeAgo(n.time)}</div>
                </div>
            </div>
        `).join('');

        // Click to mark as read
        list.querySelectorAll('.notification-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = item.dataset.id;
                App.markNotificationRead(id);
                item.classList.remove('unread');
                // Update unread count
                const unreadCount = list.querySelectorAll('.unread').length;
                if (countEl) {
                    countEl.textContent = `${notifs.length} (${unreadCount} unread)`;
                }
            });
        });

        // Mark all read button
        const markAllBtn = document.getElementById('markAllReadPage');
        if (markAllBtn) {
            markAllBtn.addEventListener('click', () => {
                App.markAllNotificationsRead();
                list.querySelectorAll('.notification-item').forEach(item => {
                    item.classList.remove('unread');
                });
                if (countEl) countEl.textContent = notifs.length;
                App.showToast('All notifications marked as read', 'success');
            });
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('notificationsListPage')) {
        Notifications.init();
    }
});