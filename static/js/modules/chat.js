/**
 * Chat Module - Handles chat functionality
 */

const Chat = {
    conversationHistory: [],
    currentChatId: null,
    isWaiting: false,

    /**
     * Initialize chat
     */
    init() {
        const form = document.getElementById('chat-form');
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        // Temperature slider
        const tempSlider = document.getElementById('temperature');
        if (tempSlider) {
            tempSlider.addEventListener('change', (e) => {
                document.getElementById('temp-value').textContent = e.target.value;
            });
        }
    },

    /**
     * Handle form submission
     */
    async handleSubmit(e) {
        e.preventDefault();

        if (this.isWaiting) {
            UI.showToast('Waiting for response...', 'info');
            return;
        }

        const input = document.getElementById('message-input');
        const message = input.value.trim();

        if (!message) {
            return;
        }

        // Add user message to chat
        UI.addMessage(message, 'user');
        this.conversationHistory.push({
            role: 'user',
            content: message,
        });

        // Clear input
        input.value = '';
        input.style.height = 'auto';

        // Set waiting state
        this.isWaiting = true;
        UI.addTypingIndicator();

        try {
            // Get temperature from slider
            const temperature = parseFloat(document.getElementById('temperature').value);

            // Send request to API
            const response = await API.chat.sendMessage(this.conversationHistory, {
                temperature,
                stream: false,
            });

            // Remove typing indicator
            UI.removeTypingIndicator();

            // Add assistant response
            UI.addMessage(response.content, 'assistant');
            this.conversationHistory.push({
                role: 'assistant',
                content: response.content,
            });
        } catch (error) {
            UI.removeTypingIndicator();
            UI.showToast('Error: ' + error.message, 'error');
            console.error(error);
        } finally {
            this.isWaiting = false;
        }
    },

    /**
     * Load chat history
     */
    async loadHistory() {
        try {
            const chats = await API.chat.getHistory();
            const historyList = document.getElementById('chat-history-list');

            if (historyList && chats.length > 0) {
                historyList.innerHTML = chats.map(chat => `
                    <div class="history-item" data-chat-id="${chat.id}">
                        <div class="history-info">
                            <h4>${chat.title}</h4>
                            <p>${new Date(chat.created_at).toLocaleString()}</p>
                        </div>
                        <div class="history-actions">
                            <button class="history-action-btn" onclick="Chat.loadChat('${chat.id}')" title="Open">
                                <i class="fas fa-arrow-right"></i>
                            </button>
                            <button class="history-action-btn" onclick="Chat.renameChat('${chat.id}')" title="Rename">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="history-action-btn" onclick="Chat.deleteChat('${chat.id}')" title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `).join('');
            }
        } catch (error) {
            console.error('Error loading chat history:', error);
        }
    },

    /**
     * Load specific chat
     */
    async loadChat(chatId) {
        try {
            const chat = await API.chat.getChat(chatId);
            this.conversationHistory = chat.messages;
            this.currentChatId = chatId;

            // Clear and reload chat display
            UI.clearChat();
            chat.messages.forEach(msg => {
                UI.addMessage(msg.content, msg.role);
            });

            UI.navigateTo('chat');
        } catch (error) {
            UI.showToast('Error loading chat', 'error');
            console.error(error);
        }
    },

    /**
     * Delete chat
     */
    async deleteChat(chatId) {
        if (confirm('Are you sure you want to delete this chat?')) {
            try {
                await API.chat.deleteChat(chatId);
                UI.showToast('Chat deleted', 'success');
                await this.loadHistory();
            } catch (error) {
                UI.showToast('Error deleting chat', 'error');
                console.error(error);
            }
        }
    },

    /**
     * Rename chat
     */
    async renameChat(chatId) {
        const newTitle = prompt('Enter new title:');
        if (newTitle) {
            try {
                await API.chat.renameChat(chatId, newTitle);
                UI.showToast('Chat renamed', 'success');
                await this.loadHistory();
            } catch (error) {
                UI.showToast('Error renaming chat', 'error');
                console.error(error);
            }
        }
    },
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Chat;
}
