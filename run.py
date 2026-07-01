#!/usr/bin/env python
"""
MiniGPT AI - Main Application Entry Point
Run this file to start the application
"""

import os
import sys
from pathlib import Path

# Add the app directory to the Python path
sys.path.insert(0, str(Path(__file__).parent))

if __name__ == "__main__":
    import uvicorn
    from app.core.config import settings
    
    print(f"""
    ╔══════════════════════════════════════════════════════════════╗
    ║                                                              ║
    ║          🚀 MiniGPT AI - Starting Application              ║
    ║                                                              ║
    ║         Your Personal Generative AI Workspace              ║
    ║                                                              ║
    ╚══════════════════════════════════════════════════════════════╝
    """)
    
    print(f"📌 Version: {settings.APP_VERSION}")
    print(f"🌐 Host: {settings.HOST}")
    print(f"🔌 Port: {settings.PORT}")
    print(f"🔧 Debug Mode: {settings.DEBUG}")
    print(f"📊 Streaming: {settings.STREAMING_ENABLED}")
    print()
    print("🔗 Access points:")
    print(f"   Frontend: http://localhost:{settings.PORT}")
    print(f"   API Docs: http://localhost:{settings.PORT}/api/docs")
    print()
    
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level="info"
    )
