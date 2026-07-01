"""
OCR Processing Schemas
"""
from typing import Optional
from pydantic import BaseModel, Field


class OCRRequest(BaseModel):
    """OCR request"""
    image_url: str = Field(..., description="Image URL or path")
    language: str = Field("auto", description="OCR language code")
    doc_type: str = Field("general", description="Document type: general, invoice, receipt, notes")


class OCRResponse(BaseModel):
    """OCR response"""
    text: str = Field(..., description="Extracted text")
    confidence: float = Field(..., description="Recognition confidence (0-1)")
    detected_language: str = Field(..., description="Detected language")
    lines: list = Field(..., description="Detected text lines with coordinates")
    model: str = Field(..., description="Model used")
