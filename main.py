"""
MiniGPT AI - Main FastAPI Application
A professional Generative AI platform
"""
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from app.core.config import settings
from app.routers import chat, image, text, speech, ocr

# Initialize FastAPI application
app = FastAPI(
    title=settings.APP_NAME,
    description="Professional Generative AI Platform",
    version=settings.APP_VERSION,
    docs_url="/api/docs",
    openapi_url="/api/openapi.json",
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
if os.path.exists("static"):
    app.mount("/static", StaticFiles(directory="static"), name="static")

# Include routers
app.include_router(chat.router, prefix=settings.API_PREFIX)
app.include_router(image.router, prefix=settings.API_PREFIX)
app.include_router(text.router, prefix=settings.API_PREFIX)
app.include_router(speech.router, prefix=settings.API_PREFIX)
app.include_router(ocr.router, prefix=settings.API_PREFIX)


@app.get("/")
async def root():
    """Root endpoint - serve index.html"""
    if os.path.exists("static/index.html"):
        return FileResponse("static/index.html", media_type="text/html")
    return {"message": "MiniGPT AI - Welcome to your personal AI workspace"}


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION
    }


@app.get("/api/settings")
async def get_settings():
    """Get application settings (public info only)"""
    return {
        "app_name": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "streaming_enabled": settings.STREAMING_ENABLED,
        "default_temperature": settings.DEFAULT_TEMPERATURE,
        "default_top_p": settings.DEFAULT_TOP_P,
        "default_max_tokens": settings.DEFAULT_MAX_TOKENS,
    }


@app.on_event("startup")
async def startup_event():
    """Create necessary directories on startup"""
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    os.makedirs(settings.GENERATED_DIR, exist_ok=True)
    os.makedirs(settings.LOGS_DIR, exist_ok=True)
    print(f"🚀 {settings.APP_NAME} v{settings.APP_VERSION} started")
    print(f"📚 API Docs: http://localhost:{settings.PORT}/api/docs")


@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown"""
    print(f"👋 {settings.APP_NAME} stopped")


if __name__ == "__main__":
    import uvicorn
    
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level="info"
    )
