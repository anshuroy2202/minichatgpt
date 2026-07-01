/**
 * UI Module - Handles UI interactions and DOM manipulation
 */

const UI = {
    /**
     * Show toast notification
     */
    showToast(message, type = 'info', duration = 3000) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, duration);
    },

    /**
     * Navigate to view
     */
    navigateTo(viewName) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        // Show selected view
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.add('active');
        }

        // Update sidebar active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-view="${viewName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Update page title
        const titleMap = {
            'chat': 'AI Chat',
            'image-gen': 'Image Generator',
            'image-analyzer': 'Image Analyzer',
            'notes': 'Notes Generator',
            'story': 'Story Generator',
            'code': 'Code Assistant',
            'summarizer': 'Text Summarizer',
            'translator': 'Translator',
            'grammar': 'Grammar Checker',
            'speech-to-text': 'Speech to Text',
            'text-to-speech': 'Text to Speech',
            'ocr': 'OCR',
            'prompts': 'Prompt Library',
            'history': 'Chat History',
            'saved': 'Saved Items',
            'settings': 'Settings',
        };

        document.getElementById('page-title').textContent = titleMap[viewName] || viewName;

        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            document.getElementById('sidebar').classList.add('collapsed');
        }
    },

    /**
     * Add message to chat
     */
    addMessage(content, role = 'assistant', isStreaming = false) {
        const messagesContainer = document.getElementById('messages');
        
        // Clear welcome message if present
        const welcomeMessage = messagesContainer.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }

        const message = document.createElement('div');
        message.className = `message ${role}`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        if (isStreaming) {
            messageContent.id = 'streaming-message';
        }
        
        // Render markdown for assistant messages
        if (role === 'assistant') {
            messageContent.innerHTML = marked.parse(content);
            // Highlight code blocks
            messageContent.querySelectorAll('pre code').forEach(block => {
                hljs.highlightElement(block);
            });
        } else {
            messageContent.textContent = content;
        }
        
        message.appendChild(messageContent);
        
        // Add action buttons for assistant messages
        if (role === 'assistant') {
            const actions = document.createElement('div');
            actions.className = 'message-actions';
            actions.innerHTML = `
                <button class="message-action-btn" title="Copy" onclick="UI.copyToClipboard('${content.replace(/'/g, "\\'")}')">
                    <i class="fas fa-copy"></i>
                </button>
                <button class="message-action-btn" title="Like">
                    <i class="fas fa-thumbs-up"></i>
                </button>
                <button class="message-action-btn" title="Dislike">
                    <i class="fas fa-thumbs-down"></i>
                </button>
            `;
            message.appendChild(actions);
        }
        
        messagesContainer.appendChild(message);
        
        // Auto-scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        return messageContent;
    },

    /**
     * Add typing indicator
     */
    addTypingIndicator() {
        const messagesContainer = document.getElementById('messages');
        const typing = document.createElement('div');
        typing.className = 'message assistant';
        typing.id = 'typing-indicator';
        typing.innerHTML = `
            <div class="message-content">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typing);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    },

    /**
     * Remove typing indicator
     */
    removeTypingIndicator() {
        const typing = document.getElementById('typing-indicator');
        if (typing) {
            typing.remove();
        }
    },

    /**
     * Copy to clipboard
     */
    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showToast('Copied to clipboard!', 'success');
        }).catch(err => {
            this.showToast('Failed to copy', 'error');
        });
    },

    /**
     * Show loading overlay
     */
    showLoading(show = true) {
        const overlay = document.getElementById('loading-overlay');
        if (show) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    },

    /**
     * Toggle sidebar
     */
    toggleSidebar() {
        document.getElementById('sidebar').classList.toggle('collapsed');
    },

    /**
     * Show output in tool container
     */
    showOutput(outputId, content) {
        const output = document.getElementById(outputId);
        if (output) {
            output.innerHTML = `
                <div class="output-content">
                    ${typeof content === 'string' ? marked.parse(content) : ''}
                </div>
            `;
            // Highlight code blocks if present
            output.querySelectorAll('pre code').forEach(block => {
                hljs.highlightElement(block);
            });
        }
    },

    /**
     * Clear chat
     */
    clearChat() {
        const messagesContainer = document.getElementById('messages');
        messagesContainer.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-icon">
                    <i class="fas fa-brain"></i>
                </div>
                <h2>Welcome to MiniGPT AI</h2>
                <p>Start a conversation with your personal AI assistant</p>
            </div>
        `;
    },
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UI;
}
