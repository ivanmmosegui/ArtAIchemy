from PIL import Image, ImageFilter, ImageOps
import base64
import io
import logging

logger = logging.getLogger(__name__)

class ImageFilterProcessor:
    """
    Clase para aplicar varios filtros de imagen
    """
    
    def __init__(self):
        logger.info("ImageFilter inicializado")
    
    def apply_filter(self, image_base64, filter_type, value=None):
        """
        Aplicar un filtro a la imagen
        
        Args:
            image_base64: Imagen codificada en Base64
            filter_type: Tipo de filtro ('blur', 'sharpen', 'grayscale', 'sepia', 'invert')
        
        Returns:
            Imagen filtrada codificada en Base64
        """
        try:
            # Decodificar la imagen base64
            image_data = base64.b64decode(image_base64)
            image = Image.open(io.BytesIO(image_data))
              # Asegurar que la imagen esté en modo RGB
            if image.mode != 'RGB':
                image = image.convert('RGB')
            
            # Aplicar el filtro solicitado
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
                raise ValueError(f"Tipo de filtro desconocido: {filter_type}")
            
            # Convertir de vuelta a base64
            output_buffer = io.BytesIO()
            filtered_image.save(output_buffer, format='PNG')
            output_buffer.seek(0)
            result_base64 = base64.b64encode(output_buffer.getvalue()).decode('utf-8')
            logger.info(f"Filtro {filter_type} aplicado exitosamente")
            return result_base64
            
        except Exception as e:
            logger.error(f"Error aplicando el filtro {filter_type}: {str(e)}")
            raise

    def _apply_color_tint(self, image, dark_color, light_color):
        """Aplicar filtro de tinte de color a la imagen usando ImageOps.colorize"""
        gray_image = image.convert('L') # Convertir imagen a escala de grises primero
        tinted_image = ImageOps.colorize(gray_image, dark_color, light_color)
        
        return tinted_image
