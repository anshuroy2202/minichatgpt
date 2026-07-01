"""
Speech Router - Speech Processing Endpoints
"""
from fastapi import APIRouter, HTTPException, UploadFile, File
from app.schemas.speech import (
    SpeechToTextRequest, SpeechToTextResponse,
    TextToSpeechRequest, TextToSpeechResponse
)
from app.services.speech_service import SpeechService

router = APIRouter(prefix="/speech", tags=["speech"])
speech_service = SpeechService()


@router.post("/speech-to-text", response_model=SpeechToTextResponse)
async def speech_to_text(request: SpeechToTextRequest) -> SpeechToTextResponse:
    """
    Transcribe speech to text
    
    - **audio_url**: Path to audio file
    - **language**: Language code or 'auto' for auto-detection
    """
    try:
        response = await speech_service.speech_to_text(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/upload-audio")
async def upload_audio(file: UploadFile = File(...)):
    """Upload audio file for transcription"""
    try:
        return {
            "filename": file.filename,
            "size": file.size,
            "content_type": file.content_type,
            "status": "uploaded"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/text-to-speech", response_model=TextToSpeechResponse)
async def text_to_speech(request: TextToSpeechRequest) -> TextToSpeechResponse:
    """
    Convert text to speech
    
    - **text**: Text to convert to speech
    - **voice**: male or female
    - **language**: Language code
    - **speed**: Speech speed (0.5 - 2.0)
    """
    try:
        response = await speech_service.text_to_speech(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
