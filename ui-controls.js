// UI Controls Management
const UIControls = {
    messageFormVisible: false,

    init() {
        // Toggle messages button
        const toggleBtn = document.getElementById('toggle-messages');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.handleToggleMessages());
        }

        // Open message form button
        const openFormBtn = document.getElementById('open-form-btn');
        if (openFormBtn) {
            openFormBtn.addEventListener('click', () => this.toggleMessageForm());
        }

        // Submit message button
        const submitBtn = document.getElementById('submit-message');
        if (submitBtn) {
            submitBtn.addEventListener('click', () => this.handleSubmitMessage());
        }

        // Cancel message button
        const cancelBtn = document.getElementById('cancel-message');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => this.toggleMessageForm());
        }

        // Enter key to submit
        const messageInput = document.getElementById('message-input');
        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleSubmitMessage();
                }
            });
        }

        console.log('UI Controls initialized');
    },

    // Handle toggle messages visibility
    handleToggleMessages() {
        const toggleBtn = document.getElementById('toggle-messages');
        const visible = window.ARScene.toggleMessages();
        
        if (toggleBtn) {
            toggleBtn.textContent = visible ? 'Hide Messages' : 'Show Messages';
        }
    },

    // Toggle message form visibility
    toggleMessageForm() {
        this.messageFormVisible = !this.messageFormVisible;
        const form = document.getElementById('message-form');
        const input = document.getElementById('message-input');
        
        if (form) {
            if (this.messageFormVisible) {
                form.classList.remove('hidden');
                if (input) {
                    setTimeout(() => input.focus(), 100);
                }
            } else {
                form.classList.add('hidden');
                if (input) {
                    input.value = '';
                }
            }
        }
    },

    // Handle message submission
    async handleSubmitMessage() {
        const input = document.getElementById('message-input');
        if (!input) return;

        const messageText = input.value.trim();
        
        if (!messageText) {
            this.showNotification('Please enter a message', 'error');
            return;
        }

        if (messageText.length > 100) {
            this.showNotification('Message too long (max 100 characters)', 'error');
            return;
        }

        // Disable submit button while processing
        const submitBtn = document.getElementById('submit-message');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Add message to Firebase
        const result = await window.FirebaseOperations.addMessage(messageText);

        if (result.success) {
            this.showNotification('Message added!', 'success');
            input.value = '';
            this.toggleMessageForm();
        } else {
            this.showNotification('Failed to add message. Please try again.', 'error');
        }

        // Re-enable button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    },

    // Show notification toast
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelector('.notification-toast');
        if (existing) {
            existing.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification-toast ${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 15px 25px;
            border-radius: 10px;
            font-weight: 600;
            font-size: 14px;
            z-index: 10000;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            animation: slideDown 0.3s ease-out;
            ${type === 'success' ? 'background: #10b981; color: white;' : ''}
            ${type === 'error' ? 'background: #ef4444; color: white;' : ''}
            ${type === 'info' ? 'background: #3b82f6; color: white;' : ''}
        `;

        // Add animation keyframes if not exists
        if (!document.querySelector('#notification-animation')) {
            const style = document.createElement('style');
            style.id = 'notification-animation';
            style.textContent = `
                @keyframes slideDown {
                    from {
                        transform: translateX(-50%) translateY(-100px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(-50%) translateY(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideDown 0.3s ease-out reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },

    // Change text layout (for future layout selector)
    changeLayout(layoutType) {
        if (window.ARScene) {
            window.ARScene.changeLayout(layoutType);
            this.showNotification(`Layout changed to ${layoutType}`, 'info');
        }
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => UIControls.init());
} else {
    UIControls.init();
}

// Export for use in other files
window.UIControls = UIControls;
