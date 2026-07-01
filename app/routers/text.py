"""
Text Router - Text Processing Endpoints
"""
from fastapi import APIRouter, HTTPException
from app.schemas.text import (
    SummarizeRequest, SummarizeResponse,
    TranslateRequest, TranslateResponse,
    GrammarRequest, GrammarResponse,
    NotesRequest, NotesResponse,
    StoryRequest, StoryResponse
)
from app.services.text_service import TextService

router = APIRouter(prefix="/text", tags=["text"])
text_service = TextService()


@router.post("/summarize", response_model=SummarizeResponse)
async def summarize(request: SummarizeRequest) -> SummarizeResponse:
    """
    Summarize text content
    
    - **text**: Text to summarize
    - **summary_type**: summary, bullet_points, or key_ideas
    - **length**: short, medium, or long
    """
    try:
        response = await text_service.summarize(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/translate", response_model=TranslateResponse)
async def translate(request: TranslateRequest) -> TranslateResponse:
    """
    Translate text between languages
    
    - **text**: Text to translate
    - **source_language**: Language code or 'auto'
    - **target_language**: Target language code
    """
    try:
        response = await text_service.translate(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/grammar", response_model=GrammarResponse)
async def check_grammar(request: GrammarRequest) -> GrammarResponse:
    """
    Check and correct grammar
    
    - **text**: Text to check
    - **style**: casual, professional, or academic
    """
    try:
        response = await text_service.check_grammar(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/notes", response_model=NotesResponse)
async def generate_notes(request: NotesRequest) -> NotesResponse:
    """
    Generate structured notes on a topic
    
    - **topic**: Topic for notes
    - **level**: beginner, intermediate, or advanced
    - **format**: structured, outline, or detailed
    """
    try:
        response = await text_service.generate_notes(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/story", response_model=StoryResponse)
async def generate_story(request: StoryRequest) -> StoryResponse:
    """
    Generate creative story
    
    - **genre**: Story genre (fantasy, sci-fi, romance, etc.)
    - **characters**: List of character names
    - **theme**: Story theme or setting
    - **length**: short, medium, or long
    """
    try:
        response = await text_service.generate_story(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
