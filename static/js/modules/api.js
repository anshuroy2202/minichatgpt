/**
 * API Module - Handles all API communication
 */

const API = {
    BASE_URL: '/api',
    
    /**
     * Generic fetch wrapper
     */
    async fetch(endpoint, options = {}) {
        const url = `${this.BASE_URL}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
        };
        
        const response = await fetch(url, {
            ...defaultOptions,
            ...options,
        });
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }
        
        return response.json();
    },

    /**
     * Chat Endpoints
     */
    chat: {
        async sendMessage(messages, options = {}) {
            return API.fetch('/chat', {
                method: 'POST',
                body: JSON.stringify({
                    messages,
                    temperature: options.temperature || 0.7,
                    top_p: options.top_p || 0.9,
                    max_tokens: options.max_tokens || 2048,
                    stream: options.stream || true,
                }),
            });
        },

        async getHistory() {
            return API.fetch('/chat/history');
        },

        async getChat(chatId) {
            return API.fetch(`/chat/history/${chatId}`);
        },

        async deleteChat(chatId) {
            return API.fetch(`/chat/history/${chatId}`, {
                method: 'DELETE',
            });
        },

        async renameChat(chatId, title) {
            return API.fetch(`/chat/history/${chatId}/rename?title=${title}`, {
                method: 'PUT',
            });
        },

        async pinChat(chatId) {
            return API.fetch(`/chat/history/${chatId}/pin`, {
                method: 'POST',
            });
        },
    },

    /**
     * Image Endpoints
     */
    image: {
        async generateImage(prompt, options = {}) {
            return API.fetch('/image/text-to-image', {
                method: 'POST',
                body: JSON.stringify({
                    prompt,
                    negative_prompt: options.negative_prompt || '',
                    size: options.size || '512x512',
                    aspect_ratio: options.aspect_ratio || '1:1',
                    style: options.style || 'realistic',
                    seed: options.seed || null,
                    steps: options.steps || 20,
                    guidance_scale: options.guidance_scale || 7.5,
                }),
            });
        },

        async analyzeImage(imageUrl, analysisType = 'full') {
            return API.fetch('/image/image-to-text', {
                method: 'POST',
                body: JSON.stringify({
                    image_url: imageUrl,
                    analysis_type: analysisType,
                }),
            });
        },
    },

    /**
     * Text Processing Endpoints
     */
    text: {
        async summarize(text, options = {}) {
            return API.fetch('/text/summarize', {
                method: 'POST',
                body: JSON.stringify({
                    text,
                    summary_type: options.summary_type || 'summary',
                    length: options.length || 'medium',
                }),
            });
        },

        async translate(text, targetLanguage, sourceLanguage = 'auto') {
            return API.fetch('/text/translate', {
                method: 'POST',
                body: JSON.stringify({
                    text,
                    source_language: sourceLanguage,
                    target_language: targetLanguage,
                }),
            });
        },

        async checkGrammar(text, style = 'professional') {
            return API.fetch('/text/grammar', {
                method: 'POST',
                body: JSON.stringify({
                    text,
                    style,
                }),
            });
        },

        async generateNotes(topic, options = {}) {
            return API.fetch('/text/notes', {
                method: 'POST',
                body: JSON.stringify({
                    topic,
                    level: options.level || 'intermediate',
                    format: options.format || 'structured',
                }),
            });
        },

        async generateStory(genre, characters, theme, length = 'medium') {
            return API.fetch('/text/story', {
                method: 'POST',
                body: JSON.stringify({
                    genre,
                    characters,
                    theme,
                    length,
                }),
            });
        },
    },

    /**
     * Speech Endpoints
     */
    speech: {
        async speechToText(audioUrl, language = 'auto') {
            return API.fetch('/speech/speech-to-text', {
                method: 'POST',
                body: JSON.stringify({
                    audio_url: audioUrl,
                    language,
                }),
            });
        },

        async textToSpeech(text, options = {}) {
            return API.fetch('/speech/text-to-speech', {
                method: 'POST',
                body: JSON.stringify({
                    text,
                    voice: options.voice || 'female',
                    language: options.language || 'en',
                    speed: options.speed || 1.0,
                }),
            });
        },
    },

    /**
     * OCR Endpoints
     */
    ocr: {
        async extractText(imageUrl, options = {}) {
            return API.fetch('/ocr/extract-text', {
                method: 'POST',
                body: JSON.stringify({
                    image_url: imageUrl,
                    language: options.language || 'auto',
                    doc_type: options.doc_type || 'general',
                }),
            });
        },
    },

    /**
     * Settings Endpoints
     */
    async getSettings() {
        return API.fetch('/settings');
    },

    /**
     * Health Check
     */
    async health() {
        return API.fetch('/health');
    },
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
}
