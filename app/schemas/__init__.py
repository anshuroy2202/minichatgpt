"""Schemas package"""
from .chat import ChatRequest, ChatResponse, ChatHistory, Message
from .image import TextToImageRequest, TextToImageResponse, ImageToTextRequest, ImageToTextResponse
from .text import (
    SummarizeRequest, SummarizeResponse,
    TranslateRequest, TranslateResponse,
    GrammarRequest, GrammarResponse,
    NotesRequest, NotesResponse,
    StoryRequest, StoryResponse
)
from .speech import SpeechToTextRequest, SpeechToTextResponse, TextToSpeechRequest, TextToSpeechResponse
from .ocr import OCRRequest, OCRResponse

__all__ = [
    "ChatRequest", "ChatResponse", "ChatHistory", "Message",
    "TextToImageRequest", "TextToImageResponse",
    "ImageToTextRequest", "ImageToTextResponse",
    "SummarizeRequest", "SummarizeResponse",
    "TranslateRequest", "TranslateResponse",
    "GrammarRequest", "GrammarResponse",
    "NotesRequest", "NotesResponse",
    "StoryRequest", "StoryResponse",
    "SpeechToTextRequest", "SpeechToTextResponse",
    "TextToSpeechRequest", "TextToSpeechResponse",
    "OCRRequest", "OCRResponse",
]
