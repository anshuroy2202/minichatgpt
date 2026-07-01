"""
Chat Router - AI Chat Endpoints
"""
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from app.schemas.chat import ChatRequest, ChatResponse
from app.services.chat_service import ChatService

router = APIRouter(prefix="/chat", tags=["chat"])
chat_service = ChatService()


@router.post("/", response_model=ChatResponse)
async def create_chat(request: ChatRequest) -> ChatResponse:
    """
    Create a new chat and get response
    
    - **messages**: List of conversation messages
    - **temperature**: Response randomness (0-2)
    - **top_p**: Nucleus sampling threshold
    - **max_tokens**: Maximum response length
    - **stream**: Enable streaming response
    """
    try:
        response = await chat_service.chat_completion(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/stream")
async def stream_chat(request: ChatRequest):
    """
    Stream chat response for real-time feedback
    """
    try:
        async def generate():
            async for chunk in chat_service.generate_response(request):
                yield f"data: {chunk}\n\n"
        
        return StreamingResponse(generate(), media_type="text/event-stream")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/history")
async def get_chat_history():
    """Get all chat history"""
    return chat_service.get_all_chats()


@router.get("/history/{chat_id}")
async def get_chat(chat_id: str):
    """Get specific chat"""
    chat = chat_service.get_chat(chat_id)
    if not chat:
        raise HTTPException(status_code=404, detail="Chat not found")
    return chat


@router.delete("/history/{chat_id}")
async def delete_chat(chat_id: str):
    """Delete a chat"""
    if chat_service.delete_chat(chat_id):
        return {"message": "Chat deleted"}
    raise HTTPException(status_code=404, detail="Chat not found")


@router.put("/history/{chat_id}/rename")
async def rename_chat(chat_id: str, title: str):
    """Rename a chat"""
    if chat_service.rename_chat(chat_id, title):
        return {"message": "Chat renamed"}
    raise HTTPException(status_code=404, detail="Chat not found")


@router.post("/history/{chat_id}/pin")
async def pin_chat(chat_id: str):
    """Pin/unpin a chat"""
    if chat_service.pin_chat(chat_id):
        return {"message": "Chat pin status updated"}
    raise HTTPException(status_code=404, detail="Chat not found")
