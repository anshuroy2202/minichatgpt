"""
Image Generation and Processing Schemas
"""
from typing import Optional
from pydantic import BaseModel, Field


class TextToImageRequest(BaseModel):
    """Text to Image generation request"""
    prompt: str = Field(..., description="Image prompt")
    negative_prompt: Optional[str] = Field(None, description="Negative prompt")
    size: str = Field("512x512", description="Image size (512x512, 768x768, 1024x1024)")
    aspect_ratio: str = Field("1:1", description="Aspect ratio")
    style: str = Field("realistic", description="Image style")
    seed: Optional[int] = Field(None, description="Generation seed")
    steps: int = Field(20, ge=1, le=100, description="Inference steps")
    guidance_scale: float = Field(7.5, ge=1, le=20, description="Guidance scale")


class TextToImageResponse(BaseModel):
    """Text to Image response"""
    image_url: str = Field(..., description="Generated image URL")
    prompt: str = Field(..., description="Prompt used")
    model: str = Field(..., description="Model used")
    generation_time: float = Field(..., description="Generation time in seconds")


class ImageToTextRequest(BaseModel):
    """Image to Text analysis request"""
    image_url: str = Field(..., description="Image URL or path")
    analysis_type: str = Field("full", description="Type of analysis: caption, description, objects, ocr, summary")


class ImageToTextResponse(BaseModel):
    """Image to Text response"""
    caption: Optional[str] = Field(None, description="Image caption")
    description: Optional[str] = Field(None, description="Image description")
    objects: Optional[list] = Field(None, description="Detected objects")
    ocr_text: Optional[str] = Field(None, description="Extracted text via OCR")
    summary: Optional[str] = Field(None, description="Summary of analysis")
    model: str = Field(..., description="Model used")
