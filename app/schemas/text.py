"""
Text Processing Schemas
"""
from typing import Optional, List
from pydantic import BaseModel, Field


class SummarizeRequest(BaseModel):
    """Text summarization request"""
    text: str = Field(..., description="Text to summarize")
    summary_type: str = Field("summary", description="Type: summary, bullet_points, key_ideas")
    length: str = Field("medium", description="Summary length: short, medium, long")


class SummarizeResponse(BaseModel):
    """Text summarization response"""
    summary: str = Field(..., description="Summary text")
    bullet_points: Optional[List[str]] = Field(None, description="Bullet points")
    key_ideas: Optional[List[str]] = Field(None, description="Key ideas")
    model: str = Field(..., description="Model used")


class TranslateRequest(BaseModel):
    """Translation request"""
    text: str = Field(..., description="Text to translate")
    source_language: str = Field("auto", description="Source language code")
    target_language: str = Field(..., description="Target language code")


class TranslateResponse(BaseModel):
    """Translation response"""
    translated_text: str = Field(..., description="Translated text")
    source_language: str = Field(..., description="Detected source language")
    target_language: str = Field(..., description="Target language")
    model: str = Field(..., description="Model used")


class GrammarRequest(BaseModel):
    """Grammar checking request"""
    text: str = Field(..., description="Text to check")
    style: str = Field("professional", description="Writing style: casual, professional, academic")


class GrammarResponse(BaseModel):
    """Grammar checking response"""
    corrected_text: str = Field(..., description="Corrected text")
    original_text: str = Field(..., description="Original text")
    errors_found: int = Field(..., description="Number of errors found")
    suggestions: List[dict] = Field(..., description="Correction suggestions")
    model: str = Field(..., description="Model used")


class NotesRequest(BaseModel):
    """Notes generation request"""
    topic: str = Field(..., description="Topic for notes")
    level: str = Field("intermediate", description="Education level: beginner, intermediate, advanced")
    format: str = Field("structured", description="Format: structured, outline, detailed")


class NotesResponse(BaseModel):
    """Notes generation response"""
    notes: str = Field(..., description="Generated notes")
    topic: str = Field(..., description="Topic")
    model: str = Field(..., description="Model used")


class StoryRequest(BaseModel):
    """Story generation request"""
    genre: str = Field(..., description="Story genre")
    characters: List[str] = Field(..., description="List of characters")
    theme: str = Field(..., description="Story theme")
    length: str = Field("medium", description="Story length: short, medium, long")


class StoryResponse(BaseModel):
    """Story generation response"""
    story: str = Field(..., description="Generated story")
    genre: str = Field(..., description="Genre")
    character_count: int = Field(..., description="Number of characters")
    model: str = Field(..., description="Model used")
