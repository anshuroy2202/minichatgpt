"""
OCR Router - Optical Character Recognition Endpoints
"""
from fastapi import APIRouter, HTTPException, UploadFile, File
from app.schemas.ocr import OCRRequest, OCRResponse
from app.services.ocr_service import OCRService

router = APIRouter(prefix="/ocr", tags=["ocr"])
ocr_service = OCRService()


@router.post("/extract-text", response_model=OCRResponse)
async def extract_text(request: OCRRequest) -> OCRResponse:
    """
    Extract text from image using OCR
    
    - **image_url**: Path to image file
    - **language**: Language code or 'auto'
    - **doc_type**: general, invoice, receipt, or notes
    """
    try:
        response = await ocr_service.extract_text(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/upload-document")
async def upload_document(file: UploadFile = File(...)):
    """Upload document for OCR"""
    try:
        return {
            "filename": file.filename,
            "size": file.size,
            "content_type": file.content_type,
            "status": "uploaded"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
