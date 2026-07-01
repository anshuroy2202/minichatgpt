# MiniGPT AI - Setup Instructions

## System Requirements

- **Python:** 3.8 or higher
- **RAM:** Minimum 4GB (8GB+ recommended for running AI models locally)
- **Disk Space:** Minimum 2GB (more if running local AI models)
- **OS:** Windows, macOS, or Linux
- **Browser:** Chrome, Firefox, Safari, or Edge (latest versions)

## Step-by-Step Installation Guide

### Step 1: Navigate to Project Directory

Open terminal/command prompt and navigate to the MiniGPT-AI folder:

```bash
cd path\to\MiniGPT-AI
```

### Step 2: Create Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` prefix in your terminal indicating the virtual environment is active.

### Step 3: Upgrade pip

```bash
pip install --upgrade pip
```

### Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- FastAPI
- Uvicorn
- Pydantic
- And all other required packages

**Installation time:** 2-5 minutes depending on internet speed

### Step 5: Configure Environment

Copy the example environment file:

```bash
# Windows
copy .env.example .env

# macOS/Linux
cp .env.example .env
```

Edit `.env` file if needed (optional for placeholder mode):
```bash
DEBUG=False
HOST=0.0.0.0
PORT=8000
```

### Step 6: Create Required Directories

The application will automatically create these on first run:
- `uploads/` - User uploaded files
- `generated/` - AI generated content
- `logs/` - Application logs

But you can manually create them:

```bash
mkdir uploads generated logs
```

### Step 7: Start the Application

```bash
python main.py
```

Or alternatively:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Expected Output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

### Step 8: Access the Application

Open your web browser and navigate to:

- **Frontend:** http://localhost:8000
- **API Docs:** http://localhost:8000/api/docs (interactive documentation)
- **OpenAPI Schema:** http://localhost:8000/api/openapi.json

## Verification Checklist

- [ ] Virtual environment activated (see `(venv)` in terminal)
- [ ] All dependencies installed (no error messages)
- [ ] `.env` file created
- [ ] Server running on port 8000
- [ ] Frontend loads in browser
- [ ] Splash screen appears
- [ ] Dark theme visible
- [ ] Sidebar shows all tools
- [ ] API docs accessible at `/api/docs`

## Troubleshooting

### Virtual Environment Issues

**Problem:** `python: command not found` on Mac/Linux
**Solution:**
```bash
# Use python3 instead
python3 -m venv venv
source venv/bin/activate
```

**Problem:** `venv\Scripts\activate` doesn't work on Windows
**Solution:** Try using PowerShell as administrator, or use:
```bash
python -m venv venv
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
venv\Scripts\Activate.ps1
```

### Dependency Installation Issues

**Problem:** `pip install` fails with permission denied
**Solution:**
```bash
pip install --user -r requirements.txt
```

**Problem:** Some packages fail to install
**Solution:**
```bash
# Upgrade setuptools
pip install --upgrade setuptools wheel

# Try installing again
pip install -r requirements.txt
```

### Port Already in Use

**Problem:** `Address already in use` on port 8000
**Solution:**
```bash
# Find process using port 8000
# Windows
netstat -ano | findstr :8000

# macOS/Linux
lsof -i :8000

# Kill the process or use a different port
python main.py  # Change PORT in .env
```

### Browser Issues

**Problem:** Frontend loads but nothing displays
**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito/private window
- Check browser console (F12) for errors
- Verify backend is running

**Problem:** Dark theme doesn't apply
**Solution:**
- Refresh page (Ctrl+R)
- Check if JavaScript is enabled
- Clear localStorage: `localStorage.clear()`

## Development Mode

To enable debug mode for development:

1. Edit `.env`:
```bash
DEBUG=True
```

2. Start with reload:
```bash
python main.py
```

This enables:
- Hot reload on code changes
- Detailed error messages
- Enhanced logging

## Production Deployment

### Using Gunicorn

```bash
# Install gunicorn
pip install gunicorn

# Run with 4 workers
gunicorn -w 4 -b 0.0.0.0:8000 main:app

# With configuration file
gunicorn -c gunicorn_config.py main:app
```

### Using Docker

1. Build image:
```bash
docker build -t minigpt-ai .
```

2. Run container:
```bash
docker run -p 8000:8000 minigpt-ai
```

### Using PM2 (Node.js-based Process Manager)

```bash
# Install PM2
npm install -g pm2

# Create ecosystem file
pm2 start "uvicorn main:app" --name minigpt-ai

# Save configuration
pm2 save

# Restart on system reboot
pm2 startup
```

## Running on Different Ports

To run on a different port (e.g., 3000):

```bash
# Edit .env
PORT=3000

# Or use command line
uvicorn main:app --port 3000
```

Then access at: http://localhost:3000

## Integrating Real AI Models

### Step 1: Install Additional Libraries

For different AI features, install the required libraries:

```bash
# For Chat with OpenAI
pip install openai

# For Local Language Models
pip install transformers torch

# For Image Generation
pip install diffusers

# For Speech Recognition
pip install openai-whisper librosa

# For OCR
pip install pytesseract pillow easyocr

# For Gemini
pip install google-generativeai
```

### Step 2: Add API Keys

Edit `.env` and add your API keys:

```bash
OPENAI_API_KEY=sk-your-key-here
GEMINI_API_KEY=your-gemini-key
HUGGING_FACE_API_KEY=your-hf-token
```

### Step 3: Update Service Files

Modify the service files in `app/services/` to use real models instead of placeholders.

Example for OpenAI:

```python
# app/services/chat_service.py
from openai import OpenAI

def __init__(self):
    self.client = OpenAI(api_key=settings.OPENAI_API_KEY)

async def generate_response(self, request: ChatRequest):
    response = self.client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": m.role, "content": m.content} for m in request.messages],
        temperature=request.temperature,
        max_tokens=request.max_tokens,
    )
    return response.choices[0].message.content
```

### Step 4: Restart Application

```bash
# Stop the current process (Ctrl+C)

# Start again
python main.py
```

## Common Configuration Scenarios

### Scenario 1: Development on Laptop

```bash
# .env
DEBUG=True
HOST=127.0.0.1
PORT=8000
STREAMING_ENABLED=True
MODEL_SOURCE=placeholder
```

### Scenario 2: Production Server

```bash
# .env
DEBUG=False
HOST=0.0.0.0
PORT=8000
STREAMING_ENABLED=True
MODEL_SOURCE=huggingface
OPENAI_API_KEY=sk-...
```

### Scenario 3: Local LLM Inference

```bash
# .env
DEBUG=False
MODEL_SOURCE=local
# Requires additional setup with ollama or similar
```

## Performance Optimization

### Memory Usage
- Limit max tokens in `.env`
- Use quantized models if running locally
- Enable caching for frequently used prompts

### Speed Optimization
- Enable streaming for long responses
- Use worker processes with Gunicorn
- Implement caching layer
- Use CDN for static assets in production

### Database Setup (Optional)

For storing chat history persistently:

```bash
# Install PostgreSQL driver
pip install psycopg2-binary SQLAlchemy alembic

# Update DATABASE_URL in .env
DATABASE_URL=postgresql://user:password@localhost/minigpt_db
```

## Useful Commands

```bash
# Check Python version
python --version

# List installed packages
pip list

# Create requirements from current environment
pip freeze > requirements.txt

# Update all packages
pip install -U -r requirements.txt

# Check virtual environment path
where python  # Windows
which python  # macOS/Linux

# Exit virtual environment
deactivate
```

## Next Steps

1. **Explore the UI** - Try all the different tools
2. **Check API Docs** - Visit `/api/docs` for interactive testing
3. **Read the README** - Full feature documentation
4. **Customize** - Modify colors, fonts, and UI in `static/css/styles.css`
5. **Integrate Models** - Replace placeholder services with real AI models
6. **Deploy** - Use Docker, Heroku, or your preferred platform

## Need Help?

1. **Check Console** - F12 in browser for JavaScript errors
2. **Check Logs** - Application logs in `logs/` directory
3. **API Docs** - Interactive documentation at `/api/docs`
4. **README** - Comprehensive guide in `README.md`
5. **Code Comments** - Source files have inline documentation

---

**Happy coding! 🚀**
