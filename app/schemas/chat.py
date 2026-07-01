"""
Chat Request/Response Schemas
"""
from typing import List, Optional
from pydantic import BaseModel, Field


class MessageRole(str):
    """Message role enumeration"""
    USER = "user"
    ASSISTANT = "assistant"
    SYSTEM = "system"


class Message(BaseModel):
    """Message model"""
    role: str = Field(..., description="Role: user, assistant, or system")
    content: str = Field(..., description="Message content")


class ChatRequest(BaseModel):
    """Chat request schema"""
    messages: List[Message] = Field(..., description="Conversation messages")
    temperature: float = Field(0.7, ge=0, le=2, description="Temperature for response generation")
    top_p: float = Field(0.9, ge=0, le=1, description="Top P value for nucleus sampling")
    top_k: int = Field(50, ge=0, description="Top K for filtering")
    max_tokens: int = Field(2048, ge=1, le=4096, description="Maximum tokens in response")
    stream: bool = Field(True, description="Enable streaming response")


class ChatResponse(BaseModel):
    """Chat response schema"""
    content: str = Field(..., description="Generated response content")
    model: str = Field(..., description="Model used for generation")
    completion_tokens: int = Field(..., description="Number of tokens in response")
    total_tokens: int = Field(..., description="Total tokens used")


class ChatHistory(BaseModel):
    """Chat history model"""
    id: str = Field(..., description="Unique chat ID")
    title: str = Field(..., description="Chat title")
    messages: List[Message] = Field(..., description="Chat messages")
    created_at: str = Field(..., description="Creation timestamp")
    updated_at: str = Field(..., description="Last update timestamp")
    pinned: bool = Field(False, description="Is chat pinned")
