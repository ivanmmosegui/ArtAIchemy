import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps
import base64
import io
import logging

logger = logging.getLogger(__name__)

class ImageFilterProcessor:
    """Class for applying various image filters"""
    
    def __init__(self):
        logger.info("ImageFilter initialized")
    
    def apply_filter(self, image_base64, filter_type, value=None):
        """
        Apply a filter to the image
        
        Args:
            image_base64: Base64 encoded image
            filter_type: Type of filter ('blur', 'sharpen', 'grayscale', 'sepia', 'invert')
        
        Returns:
            Base64 encoded filtered image
        """
        try:
            # Decode the base64 image
            image_data = base64.b64decode(image_base64)
            image = Image.open(io.BytesIO(image_data))
              # Ensure image is in RGB mode
            if image.mode != 'RGB':
                image = image.convert('RGB')
            
            # Apply the requested filter
            if filter_type == 'blur':
                filtered_image = image.filter(ImageFilter.BLUR)
            elif filter_type == 'sharpen':
                filtered_image = image.filter(ImageFilter.SHARPEN)
            elif filter_type == 'grayscale':
                filtered_image = image.convert('L').convert('RGB')
            elif filter_type == 'sepia':
                filtered_image = self._apply_color_tint(image, '#2a1a00', '#d4a26f')
            elif filter_type == 'arctic_blue':
                filtered_image = self._apply_color_tint(image, '#000000', '#a7d4ff')
            elif filter_type == 'rose_pink':
                filtered_image = self._apply_color_tint(image, '#2a0000', '#ff99cc')
            elif filter_type == 'emerald':
                filtered_image = self._apply_color_tint(image, '#001f00', '#a0ffc0')
            elif filter_type == 'sunset':
                filtered_image = self._apply_color_tint(image, '#331000', '#ffae42')
            elif filter_type == 'purple_haze':
                filtered_image = self._apply_color_tint(image, '#1a001a', '#d4a6ff')
            elif filter_type == 'classic_gray':
                filtered_image = self._apply_color_tint(image, '#000000', '#cccccc')
            elif filter_type == 'gold_dust':
                filtered_image = self._apply_color_tint(image, '#2c1a00', '#ffd700')
            elif filter_type == 'invert':
                filtered_image = ImageOps.invert(image)
            else:
                raise ValueError(f"Unknown filter type: {filter_type}")
            
            # Convert back to base64
            output_buffer = io.BytesIO()
            filtered_image.save(output_buffer, format='PNG')
            output_buffer.seek(0)
            
            result_base64 = base64.b64encode(output_buffer.getvalue()).decode('utf-8')
            logger.info(f"Successfully applied {filter_type} filter")
            return result_base64
            
        except Exception as e:
            logger.error(f"Error applying filter {filter_type}: {str(e)}")
            raise    
    
    def _apply_color_tint(self, image, dark_color, light_color):
        """Apply color tint filter to image using ImageOps.colorize"""
        # Convert image to grayscale first
        gray_image = image.convert('L')
        tinted_image = ImageOps.colorize(gray_image, dark_color, light_color)
        
        return tinted_image
