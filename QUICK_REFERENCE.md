# MiniGPT AI - Quick Reference Guide

## Project Overview

**MiniGPT AI** is a professional full-stack Generative AI platform that mimics ChatGPT, Claude, and Gemini.

### Quick Stats
- **Backend:** FastAPI with 5 service modules
- **Frontend:** Vanilla JS with 3000+ lines of CSS
- **Total Lines of Code:** 10,000+
- **Components:** 12 AI tools + Chat interface
- **Status:** Production-ready with placeholder models

## Directory Structure at a Glance

```
MiniGPT-AI/
├── app/                          # Backend application
│   ├── routers/                 # 5 endpoint files
│   ├── services/                # 5 service files
│   ├── schemas/                 # 5 schema files
│   ├── core/config.py          # Configuration
│   ├── utils/helpers.py        # Utilities
│   └── __init__.py
├── static/
│   ├── index.html              # Single-page app
│   ├── css/styles.css          # 3000+ lines
│   └── js/
│       ├── app.js              # Main logic
│       └── modules/            # 4 modules
├── main.py                      # FastAPI app
├── run.py                       # Runner script
├── requirements.txt             # Python packages
├── .env.example                # Config template
├── .gitignore
├── Dockerfile                  # Docker container
├── docker-compose.yml          # Docker compose
├── README.md                   # Full docs
├── SETUP.md                    # Installation
└── MODEL_INTEGRATION.md        # AI model guide
```

## Getting Started (3 Steps)

### 1. Setup
```bash
cd MiniGPT-AI
python -m venv venv
venv\Scripts\activate          # Windows
# or: source venv/bin/activate  # Mac/Linux
pip install -r requirements.txt
```

### 2. Run
```bash
python main.py
# Access: http://localhost:8000
```

### 3. Explore
- Frontend: http://localhost:8000
- API Docs: http://localhost:8000/api/docs

## Core API Endpoints

### Chat
- `POST /api/chat` - Send message
- `GET /api/chat/history` - Get all chats
- `DELETE /api/chat/history/{id}` - Delete chat

### Image
- `POST /api/image/text-to-image` - Generate image
- `POST /api/image/image-to-text` - Analyze image

### Text
- `POST /api/text/summarize` - Summarize
- `POST /api/text/translate` - Translate
- `POST /api/text/grammar` - Check grammar
- `POST /api/text/notes` - Generate notes
- `POST /api/text/story` - Generate story

### Speech
- `POST /api/speech/speech-to-text` - Transcribe
- `POST /api/speech/text-to-speech` - Synthesize

### OCR
- `POST /api/ocr/extract-text` - Extract text

## Frontend Structure

### Main View Components
1. **Chat View** - Conversation interface
2. **Image Generator** - Text-to-image
3. **Image Analyzer** - Image-to-text
4. **Notes Generator** - Topic-based notes
5. **Story Generator** - Creative stories
6. **Code Assistant** - Programming help
7. **Text Tools** - Summarizer, Translator, Grammar
8. **Speech Tools** - Speech-to-text, Text-to-speech
9. **OCR** - Document text extraction
10. **Prompt Library** - Pre-made prompts
11. **Chat History** - Saved conversations
12. **Settings** - Configuration

### UI Features
- Dark/Light theme toggle
- Responsive mobile layout
- Streaming message animation
- Markdown rendering
- Code syntax highlighting
- Toast notifications
- Profile menu
- Auto-scrolling chat

## JavaScript Modules

### api.js
Handles all API communication
- `API.chat.*` - Chat operations
- `API.image.*` - Image operations
- `API.text.*` - Text operations
- `API.speech.*` - Speech operations
- `API.ocr.*` - OCR operations

### ui.js
UI utilities
- `UI.showToast()` - Notifications
- `UI.addMessage()` - Chat messages
- `UI.navigateTo()` - View navigation
- `UI.showOutput()` - Display results

### theme.js
Theme management
- `Theme.init()` - Initialize
- `Theme.setTheme()` - Set theme
- `Theme.toggle()` - Toggle theme

### chat.js
Chat logic
- `Chat.init()` - Initialize
- `Chat.handleSubmit()` - Send message
- `Chat.loadHistory()` - Load chats

### app.js
Main application
- Event listener setup
- Form handling
- File uploads
- Tool initialization

## Common Tasks

### Change Theme Colors
Edit `static/css/styles.css`:
```css
:root {
    --accent-primary: #6366f1;      /* Main color */
    --accent-secondary: #8b5cf6;    /* Secondary */
    --bg-primary: #0a0e27;          /* Background */
    /* ... more variables ... */
}
```

### Integrate OpenAI
1. Install: `pip install openai`
2. Add key: `OPENAI_API_KEY=sk-...` in `.env`
3. Edit `app/services/chat_service.py`
4. Replace placeholder logic with OpenAI API calls

### Deploy to Production
```bash
# Option 1: Gunicorn
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app

# Option 2: Docker
docker build -t minigpt-ai .
docker run -p 8000:8000 minigpt-ai

# Option 3: Heroku
heroku create minigpt-ai
git push heroku main
```

### Add Custom Prompt
Edit `static/index.html` and add to `.prompts-grid`:
```html
<button class="prompt-card" onclick="insertPrompt('Your prompt here')">
    <strong>Title</strong>
    <p>Description</p>
</button>
```

## Configuration Variables

### .env Settings
```bash
DEBUG=False                          # Debug mode
HOST=0.0.0.0                        # Server host
PORT=8000                           # Server port
STREAMING_ENABLED=True              # Stream responses
DEFAULT_TEMPERATURE=0.7             # LLM temperature
DEFAULT_MAX_TOKENS=2048             # Max response length
OPENAI_API_KEY=sk-...              # OpenAI key (optional)
GEMINI_API_KEY=...                 # Gemini key (optional)
```

## CSS Variables

### Theme Colors
- `--accent-primary` - Brand color
- `--accent-secondary` - Secondary brand
- `--accent-tertiary` - Tertiary accent
- `--bg-primary` - Main background
- `--bg-secondary` - Secondary background
- `--text-primary` - Main text color
- `--text-secondary` - Secondary text

### Sizing
- `--sidebar-width: 280px` - Sidebar width
- `--header-height: 60px` - Header height
- `--border-radius: 12px` - Corner radius

### Effects
- `--shadow-lg` - Large shadow
- `--transition-base: 250ms ease` - Animation timing

## Performance Tips

1. **Cache API responses** - Reduce API calls
2. **Lazy load components** - Load on demand
3. **Minify assets** - Reduce file size
4. **Use CDN** - Serve static files faster
5. **Enable compression** - Gzip responses
6. **Use worker processes** - Gunicorn workers

## Debugging Tips

### Check Backend Logs
```bash
# Look for errors in terminal output
# Adjust logging level if needed
```

### Check Frontend Console
```
Press F12 → Console tab → Look for red errors
```

### Test API Directly
```bash
# Visit /api/docs
# Use interactive Swagger UI to test endpoints
```

### Check Configuration
```bash
# Verify .env file exists
# Check API keys are correct
# Verify directories exist (uploads, generated, logs)
```

## Useful Commands

```bash
# Activate virtual environment
venv\Scripts\activate              # Windows
source venv/bin/activate           # Mac/Linux

# Install/upgrade packages
pip install -r requirements.txt
pip install --upgrade pip
pip install package-name

# Generate updated requirements
pip freeze > requirements.txt

# Check Python version
python --version

# Run tests
pytest tests/

# Format code
black app/

# Check code style
flake8 app/
```

## Project Statistics

| Component | Count |
|-----------|-------|
| Python Files | 15+ |
| JS Modules | 5 |
| API Endpoints | 20+ |
| Pydantic Models | 10+ |
| Frontend Views | 12 |
| CSS Rules | 200+ |
| Lines of Code | 10,000+ |

## Supported Model Integrations

| Category | Models |
|----------|--------|
| Chat | GPT-4, Claude, Llama, Mistral, Phi |
| Image Gen | Stable Diffusion, FLUX, Kandinsky |
| Image Analysis | BLIP, Donut, LLaVA, Qwen |
| Speech-to-Text | Whisper, DeepSpeech |
| Text-to-Speech | XTTS, Bark, Coqui |
| OCR | TrOCR, PaddleOCR, Tesseract |
| Translation | M2M100, MarianMT |

## Browser Compatibility

- ✅ Chrome (90+)
- ✅ Firefox (88+)
- ✅ Safari (14+)
- ✅ Edge (90+)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## System Requirements

| Component | Minimum | Recommended |
|-----------|---------|------------|
| RAM | 4GB | 16GB |
| Disk | 2GB | 10GB |
| Python | 3.8 | 3.11 |
| VRAM | None | 8GB+ |

## File Upload Limits

- Max file size: 100MB (configurable)
- Supported formats: PNG, JPG, PDF, MP3, WAV, DOCX
- Upload directory: `uploads/`

## Next Steps

1. ✅ Explore all UI sections
2. ✅ Review API documentation at `/api/docs`
3. ✅ Read full README.md
4. ✅ Customize colors and branding
5. ✅ Integrate real AI models
6. ✅ Deploy to production
7. ✅ Monitor and maintain

## Resources

- **FastAPI Docs:** https://fastapi.tiangolo.com
- **Hugging Face:** https://huggingface.co
- **OpenAI API:** https://platform.openai.com
- **MDN Web Docs:** https://developer.mozilla.org
- **Python Docs:** https://docs.python.org

## Support & Troubleshooting

1. Check console for errors (F12)
2. Review API docs (/api/docs)
3. Check application logs
4. Review README.md and SETUP.md
5. Check .env configuration

---

**MiniGPT AI v1.0** | Production Ready | MIT License

🚀 Start building your AI-powered applications today!
