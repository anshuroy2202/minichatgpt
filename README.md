# MiniGPT AI - Your Personal Generative AI Workspace

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![FastAPI](https://img.shields.io/badge/fastapi-0.104.1-green.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

A **professional-grade, full-stack Mini ChatGPT Clone** featuring a modern UI inspired by ChatGPT, Claude, and Gemini. Built with FastAPI backend and vanilla JavaScript frontend, designed to work seamlessly with pretrained AI models from Hugging Face and major AI APIs.

## 🎯 Features

### Core Capabilities
- ✨ **AI Chat Interface** - Multi-turn conversations with streaming responses
- 🎨 **Image Generation** - Generate images from text prompts
- 👁️ **Image Analyzer** - Analyze images and extract information
- 📝 **Notes Generator** - Create structured notes on any topic
- 📖 **Story Generator** - Generate creative stories with custom parameters
- 🔧 **Code Assistant** - Get programming help and code examples
- 📊 **Text Summarizer** - Summarize long content
- 🌐 **Translator** - Translate text between languages
- ✏️ **Grammar Checker** - Check and correct grammar
- 🎤 **Speech to Text** - Convert audio to text
- 🔊 **Text to Speech** - Convert text to audio
- 📄 **OCR** - Extract text from documents and images
- 💾 **Prompt Library** - Pre-built prompts by category
- 📚 **Chat History** - Save and manage conversations
- ⚙️ **Settings Panel** - Configure AI parameters

### UI/UX Excellence
- 🌓 Dark & Light Theme with smooth transitions
- ✨ Glassmorphism design elements
- 🎬 Smooth animations and transitions
- 📱 Fully responsive design (Mobile, Tablet, Desktop)
- ⌨️ Keyboard shortcuts support
- 🎨 Professional gradient UI with AI-themed colors
- 🔔 Toast notifications
- ⌚ Real-time streaming responses
- 📖 Markdown rendering with syntax highlighting

## 🏗️ Project Architecture

```
MiniGPT-AI/
├── app/
│   ├── routers/              # API route handlers
│   │   ├── chat.py          # Chat endpoints
│   │   ├── image.py         # Image generation/analysis
│   │   ├── text.py          # Text processing
│   │   ├── speech.py        # Speech processing
│   │   └── ocr.py           # OCR endpoints
│   ├── services/            # Business logic
│   │   ├── chat_service.py
│   │   ├── image_service.py
│   │   ├── text_service.py
│   │   ├── speech_service.py
│   │   └── ocr_service.py
│   ├── schemas/             # Pydantic models
│   ├── models/              # Database models (optional)
│   ├── core/                # Configuration
│   ├── utils/               # Helper functions
│   └── middleware/          # Custom middleware
├── static/
│   ├── index.html           # Main HTML
│   ├── css/
│   │   └── styles.css       # All styles (3000+ lines)
│   └── js/
│       ├── app.js           # Main app logic
│       └── modules/
│           ├── api.js       # API wrapper
│           ├── ui.js        # UI utilities
│           ├── theme.js     # Theme management
│           └── chat.js      # Chat logic
├── uploads/                 # User uploaded files
├── generated/               # AI generated content
├── logs/                    # Application logs
├── main.py                  # FastAPI application
├── requirements.txt         # Python dependencies
├── .env.example             # Environment variables template
├── README.md                # This file
└── SETUP.md                 # Setup instructions
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser

### Installation

#### 1. Clone or Download the Project
```bash
cd MiniGPT-AI
```

#### 2. Create Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux/macOS:**
```bash
python3 -m venv venv
source venv/bin/activate
```

#### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

#### 4. Configure Environment
```bash
# Copy example environment file
cp .env.example .env

# Edit .env and add your API keys if needed
# For placeholder mode, no API keys required
```

#### 5. Run the Application
```bash
python main.py
```

Or with Uvicorn directly:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### 6. Access the Application
- **Frontend:** http://localhost:8000
- **API Docs:** http://localhost:8000/api/docs
- **OpenAPI Schema:** http://localhost:8000/api/openapi.json

## 📚 API Endpoints

### Chat
- `POST /api/chat` - Send chat message
- `POST /api/chat/stream` - Stream chat response
- `GET /api/chat/history` - Get chat history
- `GET /api/chat/history/{chat_id}` - Get specific chat
- `DELETE /api/chat/history/{chat_id}` - Delete chat
- `PUT /api/chat/history/{chat_id}/rename` - Rename chat
- `POST /api/chat/history/{chat_id}/pin` - Pin/unpin chat

### Image
- `POST /api/image/text-to-image` - Generate image from text
- `POST /api/image/image-to-text` - Analyze image

### Text Processing
- `POST /api/text/summarize` - Summarize text
- `POST /api/text/translate` - Translate text
- `POST /api/text/grammar` - Check grammar
- `POST /api/text/notes` - Generate notes
- `POST /api/text/story` - Generate story

### Speech
- `POST /api/speech/speech-to-text` - Convert speech to text
- `POST /api/speech/text-to-speech` - Convert text to speech

### OCR
- `POST /api/ocr/extract-text` - Extract text from image

## 🔌 AI Model Integration Guide

### Current State: Placeholder Mode
The application ships with **placeholder services** that provide sample responses. This allows you to:
- Develop the UI/UX without AI models
- Test the entire application flow
- Prepare infrastructure for real models

### Integration with Real Models

#### 1. OpenAI Integration
```python
# app/services/chat_service.py
from openai import OpenAI

class ChatService:
    def __init__(self):
        self.client = OpenAI(api_key=settings.OPENAI_API_KEY)
    
    async def generate_response(self, request: ChatRequest):
        response = self.client.chat.completions.create(
            model="gpt-4",
            messages=[{"role": m.role, "content": m.content} for m in request.messages],
            temperature=request.temperature,
            max_tokens=request.max_tokens,
            stream=request.stream
        )
        # Process and return response
```

#### 2. Hugging Face Transformers Integration
```python
# app/services/text_service.py
from transformers import pipeline

class TextService:
    def __init__(self):
        self.summarizer = pipeline("summarization")
        self.translator = pipeline("translation_en_to_fr")
    
    async def summarize(self, request: SummarizeRequest):
        summary = self.summarizer(request.text, max_length=130)
        # Return formatted response
```

#### 3. Image Generation with Stable Diffusion
```python
# app/services/image_service.py
from diffusers import StableDiffusionPipeline

class ImageService:
    def __init__(self):
        self.pipe = StableDiffusionPipeline.from_pretrained(
            "runwayml/stable-diffusion-v1-5"
        )
    
    async def text_to_image(self, request: TextToImageRequest):
        image = self.pipe(request.prompt).images[0]
        # Save and return image
```

#### 4. Whisper for Speech Recognition
```python
# app/services/speech_service.py
import whisper

class SpeechService:
    def __init__(self):
        self.model = whisper.load_model("base")
    
    async def speech_to_text(self, audio_path: str):
        result = self.model.transcribe(audio_path)
        return result["text"]
```

#### 5. Available Model Sources

| Feature | Models Available | Setup Required |
|---------|------------------|-----------------|
| Chat | GPT-4, Claude, Llama 2, Mistral, Phi | API key or local model |
| Image Gen | Stable Diffusion, FLUX, Kandinsky | ~4-10GB VRAM |
| Image Analysis | BLIP, Donut, LLaVA | ~2-4GB VRAM |
| Speech-to-Text | Whisper, DeepSpeech | ~2-3GB VRAM |
| Text-to-Speech | XTTS, Bark, Coqui | ~2-3GB VRAM |
| OCR | TrOCR, PaddleOCR, Tesseract | ~1-2GB VRAM |

## ⚙️ Configuration

### Environment Variables (.env)
```bash
# Core
DEBUG=False
HOST=0.0.0.0
PORT=8000

# API Keys (for real model integration)
OPENAI_API_KEY=sk-your-key
GEMINI_API_KEY=your-gemini-key
HUGGING_FACE_API_KEY=your-hf-token

# Model Configuration
MODEL_SOURCE=huggingface  # huggingface, openai, local
STREAMING_ENABLED=True

# AI Parameters
DEFAULT_TEMPERATURE=0.7
DEFAULT_TOP_P=0.9
DEFAULT_MAX_TOKENS=2048

# File Upload
MAX_FILE_SIZE=104857600  # 100MB
```

### Settings via UI
Users can customize:
- Theme (Light, Dark, Auto)
- Font size
- Temperature & sampling parameters
- Max tokens
- Streaming preference
- Animation toggle

## 🎨 UI Customization

### Theme Variables (static/css/styles.css)
```css
:root {
    --accent-primary: #6366f1;      /* Primary brand color */
    --accent-secondary: #8b5cf6;    /* Secondary color */
    --bg-primary: #0a0e27;          /* Main background */
    --text-primary: #ffffff;        /* Main text */
    /* ... more variables ... */
}
```

### Modify Colors
Edit CSS variables in `static/css/styles.css` to match your brand:
- Accent colors
- Background colors
- Text colors
- Gradients

## 🧪 Testing

### Run Backend Tests
```bash
pytest tests/
```

### Check API Documentation
Navigate to `http://localhost:8000/api/docs` for interactive API testing

### Frontend Console
Open browser DevTools to check console for errors and debug messages

## 📦 Deployment

### Production Setup

#### Using Gunicorn
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

#### Using Docker
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Using systemd (Linux)
```ini
[Unit]
Description=MiniGPT AI
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/minigpt-ai
ExecStart=/opt/minigpt-ai/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always

[Install]
WantedBy=multi-user.target
```

#### Deploy to Cloud

**Heroku:**
```bash
heroku create minigpt-ai
git push heroku main
```

**AWS (EC2):**
- Create Ubuntu instance
- Install Python 3.8+
- Clone repository
- Set up virtual environment
- Install dependencies
- Run with Gunicorn + Nginx

**Vercel (Frontend only):**
- Export static files
- Deploy to Vercel
- Configure API proxy to backend

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check Python version
python --version  # Should be 3.8+

# Check virtual environment
which python  # Should show venv path

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Frontend Not Loading
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors
- Verify backend is running on correct port
- Check CORS settings in main.py

### API Errors
- Check `/api/docs` for endpoint status
- Review application logs
- Check `.env` configuration
- Verify API keys if using real models

## 📖 Project Structure Details

### Routers (app/routers/)
Each router handles a specific feature category:
- **chat.py** - Conversation management
- **image.py** - Image generation and analysis
- **text.py** - Text processing operations
- **speech.py** - Audio handling
- **ocr.py** - Document text extraction

### Services (app/services/)
Business logic layer that:
- Communicates with AI models
- Manages data processing
- Handles streaming responses
- Implements caching if needed

### Schemas (app/schemas/)
Pydantic models for:
- Request validation
- Response typing
- API documentation

## 🔐 Security Considerations

- API keys stored in `.env` (not in repo)
- CORS configured for production
- Input validation on all endpoints
- File upload restrictions
- Rate limiting ready to implement
- SQL injection protection (Pydantic validation)

## 🤝 Contributing

This is a portfolio/demonstration project. Feel free to:
- Fork and customize
- Add new AI features
- Improve UI/UX
- Optimize performance
- Add database integration

## 📄 License

MIT License - Feel free to use in personal and commercial projects

## 🙏 Acknowledgments

Inspired by:
- ChatGPT (OpenAI)
- Claude (Anthropic)
- Gemini (Google)
- Perplexity AI

Built with:
- [FastAPI](https://fastapi.tiangolo.com/)
- [Pydantic](https://docs.pydantic.dev/)
- [Marked.js](https://marked.js.org/)
- [Highlight.js](https://highlightjs.org/)

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review API documentation at `/api/docs`
3. Check browser console for errors
4. Review application logs in `logs/` directory

## 🎓 Learning Resources

### FastAPI
- [Official Tutorial](https://fastapi.tiangolo.com/tutorial/)
- [Pydantic Documentation](https://docs.pydantic.dev/)

### AI/ML Models
- [Hugging Face Hub](https://huggingface.co/models)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Anthropic Claude](https://www.anthropic.com/claude)

### Frontend
- [Marked.js Guide](https://marked.js.org/using_advanced)
- [Highlight.js Docs](https://highlightjs.org/)

## 🎯 Future Enhancements

- [ ] User authentication & authorization
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Real AI model integration
- [ ] Advanced caching strategies
- [ ] WebSocket for real-time collaboration
- [ ] Mobile app (React Native)
- [ ] Voice input/output improvements
- [ ] Image gallery for generated images
- [ ] Conversation sharing & collaboration
- [ ] Advanced analytics dashboard

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Status:** Production Ready (with placeholder models)
