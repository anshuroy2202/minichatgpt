# MiniGPT AI - Model Integration Guide

## How to Integrate Real AI Models

This guide explains how to replace the placeholder services with real AI models.

## Architecture Overview

```
User Input
    ↓
    ├→ API Endpoint (routers/)
    ├→ Schema Validation (schemas/)
    ├→ Service Layer (services/)  ← Replace placeholder logic here
    ├→ Model Inference
    └→ Response
```

## Integration Steps for Different Models

### 1. OpenAI GPT Integration

**File to Edit:** `app/services/chat_service.py`

```python
from openai import OpenAI
import os

class ChatService:
    def __init__(self):
        self.client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    async def generate_response(self, request: ChatRequest) -> ChatResponse:
        """Use OpenAI GPT models"""
        try:
            response = self.client.chat.completions.create(
                model="gpt-4-turbo-preview",  # Or gpt-3.5-turbo
                messages=[
                    {"role": m.role, "content": m.content} 
                    for m in request.messages
                ],
                temperature=request.temperature,
                top_p=request.top_p,
                max_tokens=request.max_tokens,
            )
            
            return ChatResponse(
                content=response.choices[0].message.content,
                model=response.model,
                completion_tokens=response.usage.completion_tokens,
                total_tokens=response.usage.total_tokens
            )
        except Exception as e:
            raise Exception(f"OpenAI API Error: {str(e)}")
```

**Setup:**
```bash
pip install openai>=1.3.0
```

### 2. Google Gemini Integration

**File to Edit:** `app/services/chat_service.py`

```python
import google.generativeai as genai

class ChatService:
    def __init__(self):
        genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
        self.model = genai.GenerativeModel('gemini-pro')
    
    async def generate_response(self, request: ChatRequest):
        """Use Google Gemini"""
        try:
            prompt = request.messages[-1].content
            response = self.model.generate_content(
                prompt,
                generation_config=genai.types.GenerationConfig(
                    temperature=request.temperature,
                    top_p=request.top_p,
                    max_output_tokens=request.max_tokens,
                )
            )
            
            return ChatResponse(
                content=response.text,
                model="gemini-pro",
                completion_tokens=len(response.text.split()),
                total_tokens=len(str(request.messages).split()) + len(response.text.split())
            )
        except Exception as e:
            raise Exception(f"Gemini API Error: {str(e)}")
```

**Setup:**
```bash
pip install google-generativeai>=0.3.0
```

### 3. Hugging Face Transformers Integration

**File to Edit:** `app/services/chat_service.py`

```python
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

class ChatService:
    def __init__(self):
        self.model_name = "meta-llama/Llama-2-7b-chat"  # Or similar
        self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
        self.model = AutoModelForCausalLM.from_pretrained(
            self.model_name,
            torch_dtype=torch.float16,
            device_map="auto"
        )
    
    async def generate_response(self, request: ChatRequest):
        """Use Hugging Face models"""
        try:
            prompt = request.messages[-1].content
            
            inputs = self.tokenizer(prompt, return_tensors="pt")
            outputs = self.model.generate(
                **inputs,
                max_new_tokens=request.max_tokens,
                temperature=request.temperature,
                top_p=request.top_p,
            )
            
            response_text = self.tokenizer.decode(outputs[0], skip_special_tokens=True)
            
            return ChatResponse(
                content=response_text,
                model=self.model_name,
                completion_tokens=len(response_text.split()),
                total_tokens=len(str(request.messages).split()) + len(response_text.split())
            )
        except Exception as e:
            raise Exception(f"Model Error: {str(e)}")
```

**Setup:**
```bash
pip install transformers torch accelerate bitsandbytes
```

### 4. Stable Diffusion Image Generation

**File to Edit:** `app/services/image_service.py`

```python
from diffusers import StableDiffusionXLPipeline
import torch

class ImageService:
    def __init__(self):
        self.pipe = StableDiffusionXLPipeline.from_pretrained(
            "stabilityai/stable-diffusion-xl-base-1.0",
            torch_dtype=torch.float16,
            use_safetensors=True,
            variant="fp16"
        )
        self.pipe.to("cuda")
    
    async def text_to_image(self, request: TextToImageRequest):
        """Generate image using Stable Diffusion"""
        try:
            image = self.pipe(
                prompt=request.prompt,
                negative_prompt=request.negative_prompt,
                height=int(request.size.split('x')[0]),
                width=int(request.size.split('x')[1]),
                num_inference_steps=request.steps,
                guidance_scale=request.guidance_scale,
            ).images[0]
            
            # Save image
            image_path = f"generated/image_{datetime.now().timestamp()}.png"
            image.save(image_path)
            
            return TextToImageResponse(
                image_url=image_path,
                prompt=request.prompt,
                model="stable-diffusion-xl",
                generation_time=2.5
            )
        except Exception as e:
            raise Exception(f"Image Generation Error: {str(e)}")
```

**Setup:**
```bash
pip install diffusers transformers safetensors accelerate
```

### 5. Whisper Speech Recognition

**File to Edit:** `app/services/speech_service.py`

```python
import whisper

class SpeechService:
    def __init__(self):
        self.model = whisper.load_model("base")  # tiny, base, small, medium, large
    
    async def speech_to_text(self, request: SpeechToTextRequest):
        """Transcribe speech using Whisper"""
        try:
            result = self.model.transcribe(
                request.audio_url,
                language=None if request.language == "auto" else request.language
            )
            
            return SpeechToTextResponse(
                transcription=result["text"],
                language=result["language"],
                duration=result.get("duration", 0),
                model="whisper",
                confidence=0.95
            )
        except Exception as e:
            raise Exception(f"Transcription Error: {str(e)}")
```

**Setup:**
```bash
pip install openai-whisper librosa
```

### 6. Text-to-Speech with XTTS

**File to Edit:** `app/services/speech_service.py`

```python
from TTS.api import TTS

class SpeechService:
    def __init__(self):
        self.tts = TTS(model_name="tts_models/multilingual/multi-dataset/xtts_v2", gpu=True)
    
    async def text_to_speech(self, request: TextToSpeechRequest):
        """Generate speech using XTTS"""
        try:
            output_path = f"generated/speech_{datetime.now().timestamp()}.wav"
            
            self.tts.tts_to_file(
                text=request.text,
                speaker_wav="speaker.wav",  # Sample speaker
                language=request.language,
                file_path=output_path
            )
            
            return TextToSpeechResponse(
                audio_url=output_path,
                duration=len(request.text) / 150,  # Estimate
                text=request.text,
                voice=request.voice,
                model="xtts-v2"
            )
        except Exception as e:
            raise Exception(f"TTS Error: {str(e)}")
```

**Setup:**
```bash
pip install TTS
```

### 7. BLIP Image Captioning

**File to Edit:** `app/services/image_service.py`

```python
from transformers import Blip2Processor, Blip2ForConditionalGeneration
import torch
from PIL import Image

class ImageService:
    def __init__(self):
        self.processor = Blip2Processor.from_pretrained("Salesforce/blip2-opt-6.7b")
        self.model = Blip2ForConditionalGeneration.from_pretrained(
            "Salesforce/blip2-opt-6.7b",
            torch_dtype=torch.float16
        ).to("cuda")
    
    async def image_to_text(self, request: ImageToTextRequest):
        """Analyze image using BLIP"""
        try:
            image = Image.open(request.image_url)
            
            inputs = self.processor(images=image, return_tensors="pt").to("cuda")
            
            # Generate caption
            caption_ids = self.model.generate(**inputs, max_new_tokens=100)
            caption = self.processor.decode(caption_ids[0], skip_special_tokens=True)
            
            return ImageToTextResponse(
                caption=caption,
                description=caption,  # Can be extended
                objects=[],  # Placeholder
                ocr_text="",  # Placeholder
                summary=caption,
                model="blip2"
            )
        except Exception as e:
            raise Exception(f"Image Analysis Error: {str(e)}")
```

**Setup:**
```bash
pip install transformers torch pillow
```

## Model Selection Guide

| Task | Model | VRAM | Speed | Quality |
|------|-------|------|-------|---------|
| Chat | GPT-4 | 24GB | Fast | Best |
| Chat | Llama 2 13B | 16GB | Medium | Good |
| Chat | Mistral 7B | 8GB | Fast | Good |
| Image Gen | FLUX | 32GB | Slow | Best |
| Image Gen | SD XL | 16GB | Medium | Good |
| Speech-to-Text | Whisper Large | 8GB | Medium | Best |
| Image Analysis | BLIP-2 | 16GB | Medium | Good |

## Performance Optimization

### Memory Optimization
```python
# Use quantization for smaller models
from transformers import AutoModelForCausalLM
import torch

model = AutoModelForCausalLM.from_pretrained(
    "model-name",
    quantization_config=BitsAndBytesConfig(
        load_in_8bit=True,  # 8-bit quantization
    )
)
```

### Batch Processing
```python
# Process multiple requests efficiently
def batch_process(requests):
    texts = [r.prompt for r in requests]
    inputs = tokenizer(texts, return_tensors="pt", padding=True)
    outputs = model.generate(**inputs)
    return outputs
```

### Caching
```python
from functools import lru_cache

@lru_cache(maxsize=128)
async def cached_inference(prompt):
    # Cache results for repeated queries
    return model.generate(prompt)
```

## Deployment with Models

### GPU Support
```bash
# For CUDA 11.8
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118

# For CUDA 12.1
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu121
```

### Environment Configuration
```bash
# .env for production with models
MODEL_SOURCE=huggingface
CUDA_VISIBLE_DEVICES=0  # For single GPU
TORCH_HOME=/data/models  # Model cache location
```

### Docker with GPU Support
```yaml
services:
  minigpt-ai:
    build: .
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: 1
              capabilities: [gpu]
```

## Monitoring and Logging

```python
# Add logging to service methods
import logging

logger = logging.getLogger(__name__)

async def generate_response(self, request: ChatRequest):
    logger.info(f"Generating response for: {request.messages[-1].content[:50]}")
    try:
        response = await self._call_model(request)
        logger.info(f"Response generated successfully")
        return response
    except Exception as e:
        logger.error(f"Error generating response: {str(e)}")
        raise
```

## Testing with Real Models

```python
# tests/test_models.py
import pytest
from app.services.chat_service import ChatService

@pytest.mark.asyncio
async def test_chat_with_real_model():
    service = ChatService()
    request = ChatRequest(
        messages=[{"role": "user", "content": "Hello"}],
        temperature=0.7
    )
    response = await service.generate_response(request)
    assert len(response.content) > 0
```

---

**Need Help?** Refer to individual model documentation or check the official integration examples.
