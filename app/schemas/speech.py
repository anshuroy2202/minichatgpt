"""
Speech Processing Schemas
"""
from typing import Optional
from pydantic import BaseModel, Field


class SpeechToTextRequest(BaseModel):
    """Speech to Text transcription request"""
    audio_url: str = Field(..., description="Audio file URL or path")
    language: str = Field("auto", description="Language code or auto-detect")


class SpeechToTextResponse(BaseModel):
    """Speech to Text response"""
    transcription: str = Field(..., description="Transcribed text")
    language: str = Field(..., description="Detected language")
    duration: float = Field(..., description="Audio duration in seconds")
    model: str = Field(..., description="Model used")
    confidence: float = Field(..., description="Transcription confidence")


class TextToSpeechRequest(BaseModel):
    """Text to Speech synthesis request"""
    text: str = Field(..., description="Text to convert to speech")
    voice: str = Field("female", description="Voice: male, female")
    language: str = Field("en", description="Language code")
    speed: float = Field(1.0, ge=0.5, le=2.0, description="Speech speed")


class TextToSpeechResponse(BaseModel):
    """Text to Speech response"""
    audio_url: str = Field(..., description="Generated audio URL")
    duration: float = Field(..., description="Audio duration in seconds")
    text: str = Field(..., description="Original text")
    voice: str = Field(..., description="Voice used")
    model: str = Field(..., description="Model used")
