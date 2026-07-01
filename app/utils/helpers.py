"""
Helper functions and utilities
"""
import os
import uuid
from typing import Optional
from pathlib import Path


def generate_unique_id() -> str:
    """Generate unique ID"""
    return str(uuid.uuid4())


def get_file_extension(filename: str) -> str:
    """Get file extension"""
    return Path(filename).suffix.lower().lstrip('.')


def allowed_file(filename: str, allowed_extensions: set) -> bool:
    """Check if file extension is allowed"""
    return get_file_extension(filename) in allowed_extensions


def create_upload_path(base_dir: str, filename: str) -> str:
    """Create upload path for file"""
    os.makedirs(base_dir, exist_ok=True)
    unique_filename = f"{generate_unique_id()}_{filename}"
    return os.path.join(base_dir, unique_filename)


def format_file_size(size_bytes: int) -> str:
    """Format file size for display"""
    for unit in ['B', 'KB', 'MB', 'GB']:
        if size_bytes < 1024:
            return f"{size_bytes:.2f} {unit}"
        size_bytes /= 1024
    return f"{size_bytes:.2f} TB"


def sanitize_filename(filename: str) -> str:
    """Sanitize filename to prevent path traversal"""
    # Remove special characters
    import re
    return re.sub(r'[^\w\s.-]', '', filename)[:255]
