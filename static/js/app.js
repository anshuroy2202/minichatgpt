/**
 * MiniGPT AI Main Application
 * Initializes all modules and sets up event listeners
 */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', async () => {
    // Initialize all modules
    Theme.init();
    Chat.init();
    initializeEventListeners();
    hideSplashScreen();

    // Load initial data
    await loadAppData();
});

/**
 * Hide splash screen with animation
 */
function hideSplashScreen() {
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        if (splash) {
            splash.classList.add('fade-out');
            setTimeout(() => {
                splash.style.display = 'none';
            }, 300);
        }
    }, 2000);
}

/**
 * Load application data
 */
async function loadAppData() {
    try {
        // Health check
        const health = await API.health();
        console.log('✓ MiniGPT AI Backend Connected:', health);

        // Load chat history
        await Chat.loadHistory();
    } catch (error) {
        console.error('Error loading app data:', error);
        UI.showToast('Failed to connect to backend', 'error');
    }
}

/**
 * Initialize all event listeners
 */
function initializeEventListeners() {
    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const menuToggle = document.getElementById('menu-toggle');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            UI.toggleSidebar();
        });
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            UI.toggleSidebar();
        });
    }

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const view = link.getAttribute('data-view');
            UI.navigateTo(view);
        });
    });

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            Theme.toggle();
        });
    }

    // Profile menu
    const profileBtn = document.getElementById('profile-btn');
    const profileDropdown = document.getElementById('profile-dropdown');

    if (profileBtn && profileDropdown) {
        profileBtn.addEventListener('click', () => {
            profileDropdown.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove('active');
            }
        });
    }

    // Settings button
    const settingsBtn = document.getElementById('settings-btn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            UI.navigateTo('settings');
        });
    }

    // Image generation form
    const imageGenForm = document.getElementById('image-gen-form');
    if (imageGenForm) {
        imageGenForm.addEventListener('submit', handleImageGeneration);
    }

    // Image analyzer upload
    const uploadArea = document.getElementById('upload-area');
    if (uploadArea) {
        setupUploadArea(uploadArea, 'image-analyzer');
    }

    // Audio upload
    const audioUploadArea = document.getElementById('audio-upload-area');
    if (audioUploadArea) {
        setupUploadArea(audioUploadArea, 'speech-to-text');
    }

    // OCR upload
    const ocrUploadArea = document.getElementById('ocr-upload-area');
    if (ocrUploadArea) {
        setupUploadArea(ocrUploadArea, 'ocr');
    }

    // Text processing forms
    setupTextTools();

    // Auto-resize textarea
    const messageInput = document.getElementById('message-input');
    if (messageInput) {
        messageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 120) + 'px';
        });

        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                document.getElementById('chat-form').dispatchEvent(new Event('submit'));
            }
        });
    }

    // Close context menu on click
    document.addEventListener('click', () => {
        const contextMenu = document.getElementById('context-menu');
        if (contextMenu) {
            contextMenu.style.display = 'none';
        }
    });
}

/**
 * Handle image generation
 */
async function handleImageGeneration(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    UI.showLoading(true);

    try {
        const response = await API.image.generateImage(
            form.querySelector('textarea').value,
            {
                negative_prompt: form.querySelectorAll('textarea')[1].value,
                style: form.querySelectorAll('select')[0].value,
                size: form.querySelectorAll('select')[1].value,
                steps: parseInt(form.querySelector('input[type="number"]').value),
            }
        );

        const output = document.getElementById('image-output');
        output.innerHTML = `
            <div class="output-image">
                <img src="${response.image_url}" alt="Generated Image" style="max-width: 100%; border-radius: 12px;">
                <p>Generation time: ${response.generation_time.toFixed(2)}s</p>
                <button class="btn btn-primary" onclick="UI.copyToClipboard('${response.prompt}')">
                    <i class="fas fa-copy"></i> Copy Prompt
                </button>
            </div>
        `;

        UI.showToast('Image generated successfully!', 'success');
    } catch (error) {
        UI.showToast('Error generating image: ' + error.message, 'error');
        console.error(error);
    } finally {
        UI.showLoading(false);
    }
}

/**
 * Setup upload areas
 */
function setupUploadArea(uploadArea, viewType) {
    const fileInput = uploadArea.querySelector('input[type="file"]');

    uploadArea.addEventListener('click', () => fileInput.click());

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.background = 'rgba(99, 102, 241, 0.2)';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.background = '';
    });

    uploadArea.addEventListener('drop', async (e) => {
        e.preventDefault();
        uploadArea.style.background = '';

        if (e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            await handleFileUpload(file, viewType);
        }
    });

    fileInput.addEventListener('change', async (e) => {
        if (e.target.files.length > 0) {
            const file = e.target.files[0];
            await handleFileUpload(file, viewType);
        }
    });
}

/**
 * Handle file upload
 */
async function handleFileUpload(file, viewType) {
    UI.showLoading(true);

    try {
        const formData = new FormData();
        formData.append('file', file);

        // Simulate file processing
        UI.showToast(`Processing ${file.name}...`, 'info');

        // In production, implement actual upload logic
        await new Promise(resolve => setTimeout(resolve, 1500));

        UI.showToast('File processed successfully!', 'success');
    } catch (error) {
        UI.showToast('Error processing file: ' + error.message, 'error');
        console.error(error);
    } finally {
        UI.showLoading(false);
    }
}

/**
 * Setup text processing tools
 */
function setupTextTools() {
    // Summarizer
    const summarizerForm = document.getElementById('summarizer-form');
    if (summarizerForm) {
        summarizerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const text = summarizerForm.querySelector('textarea').value;
            const summaryType = summarizerForm.querySelectorAll('select')[0].value;
            const length = summarizerForm.querySelectorAll('select')[1].value;

            try {
                const response = await API.text.summarize(text, { summary_type: summaryType, length });
                UI.showOutput('summarizer-output', response.summary);
            } catch (error) {
                UI.showToast('Error: ' + error.message, 'error');
            }
        });
    }

    // Translator
    const translatorForm = document.getElementById('translator-form');
    if (translatorForm) {
        translatorForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const text = translatorForm.querySelector('textarea').value;
            const targetLang = translatorForm.querySelectorAll('select')[1].value;

            try {
                const response = await API.text.translate(text, targetLang);
                UI.showOutput('translator-output', response.translated_text);
            } catch (error) {
                UI.showToast('Error: ' + error.message, 'error');
            }
        });
    }

    // Grammar Checker
    const grammarForm = document.getElementById('grammar-form');
    if (grammarForm) {
        grammarForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const text = grammarForm.querySelector('textarea').value;
            const style = grammarForm.querySelector('select').value;

            try {
                const response = await API.text.checkGrammar(text, style);
                UI.showOutput('grammar-output', response.corrected_text);
            } catch (error) {
                UI.showToast('Error: ' + error.message, 'error');
            }
        });
    }

    // Notes Generator
    const notesForm = document.getElementById('notes-form');
    if (notesForm) {
        notesForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const topic = notesForm.querySelector('input').value;
            const level = notesForm.querySelectorAll('select')[0].value;
            const format = notesForm.querySelectorAll('select')[1].value;

            try {
                const response = await API.text.generateNotes(topic, { level, format });
                UI.showOutput('notes-output', response.notes);
            } catch (error) {
                UI.showToast('Error: ' + error.message, 'error');
            }
        });
    }

    // Story Generator
    const storyForm = document.getElementById('story-form');
    if (storyForm) {
        storyForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const genre = storyForm.querySelectorAll('select')[0].value;
            const characters = storyForm.querySelector('input').value.split(',').map(c => c.trim());
            const theme = storyForm.querySelectorAll('input')[1].value;
            const length = storyForm.querySelectorAll('select')[1].value;

            try {
                const response = await API.text.generateStory(genre, characters, theme, length);
                UI.showOutput('story-output', response.story);
            } catch (error) {
                UI.showToast('Error: ' + error.message, 'error');
            }
        });
    }

    // Text to Speech
    const ttsForm = document.getElementById('tts-form');
    if (ttsForm) {
        ttsForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const text = ttsForm.querySelector('textarea').value;
            const voice = ttsForm.querySelector('select').value;

            try {
                const response = await API.speech.textToSpeech(text, { voice });
                const output = document.getElementById('tts-output');
                output.innerHTML = `
                    <audio controls style="width: 100;">
                        <source src="${response.audio_url}" type="audio/mpeg">
                        Your browser does not support the audio element.
                    </audio>
                    <p>Duration: ${response.duration.toFixed(2)}s</p>
                `;
            } catch (error) {
                UI.showToast('Error: ' + error.message, 'error');
            }
        });
    }
}

/**
 * Insert prompt into chat
 */
function insertPrompt(prompt) {
    const input = document.getElementById('message-input');
    if (input) {
        input.value = prompt;
        input.focus();
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 120) + 'px';
        UI.navigateTo('chat');
    }
}

// Initialize AOS (Animate On Scroll)
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 600,
        once: true,
    });
}
