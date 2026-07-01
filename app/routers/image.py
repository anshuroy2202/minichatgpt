"""
Image Router - Image Generation and Processing Endpoints
"""
from fastapi import APIRouter, HTTPException, UploadFile, File
from app.schemas.image import (
    TextToImageRequest, TextToImageResponse,
    ImageToTextRequest, ImageToTextResponse
)
from app.services.image_service import ImageService

router = APIRouter(prefix="/image", tags=["image"])
image_service = ImageService()


@router.post("/text-to-image", response_model=TextToImageResponse)
async def text_to_image(request: TextToImageRequest) -> TextToImageResponse:
    """
    Generate image from text prompt
    
    - **prompt**: Image description
    - **negative_prompt**: What to avoid in image
    - **size**: Image dimensions
    - **style**: Art style (realistic, anime, pixel art, etc.)
    - **steps**: Inference steps (more = higher quality)
    - **guidance_scale**: How closely to follow prompt
    """
    try:
        response = await image_service.text_to_image(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/image-to-text", response_model=ImageToTextResponse)
async def image_to_text(request: ImageToTextRequest) -> ImageToTextResponse:
    """
    Analyze image and generate descriptions
    
    - **image_url**: Path to image file
    - **analysis_type**: Type of analysis (caption, description, objects, ocr, summary)
    """
    try:
        response = await image_service.image_to_text(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    """Upload image for processing"""
    try:
        # Placeholder for file handling
        return {
            "filename": file.filename,
            "size": file.size,
            "content_type": file.content_type,
            "status": "uploaded"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
