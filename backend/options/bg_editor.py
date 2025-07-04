"""
Editor de Fondo para ArtAlchemy Backend.

Este módulo proporciona funcionalidad para la eliminación de fondo y modificación de color de fondo.
"""
import base64
import io
import logging
from PIL import Image
from rembg import remove

logger = logging.getLogger(__name__)

class BackgroundEditor:
    """
    Una clase para manejar operaciones de edición de fondo incluyendo eliminación y cambio de color.
    """
    
    def __init__(self):
        """Inicializar el BackgroundEditor."""
        logger.info("BackgroundEditor inicializado")

    def remove_background(self, image_base64: str) -> str:
        """
        Eliminar el fondo de una imagen.
        
        Args:
            image_base64 (str): Cadena de imagen codificada en base64
            
        Returns:
            str: Imagen codificada en base64 con fondo transparente
        """
        try:
            logger.info("Eliminando fondo de la imagen")
            
            # Decodificar base64 a imagen
            image_data = base64.b64decode(image_base64)
            image = Image.open(io.BytesIO(image_data)).convert("RGB")
            
            # Eliminar fondo usando rembg
            output_image = remove(image)
            
            # Convertir de vuelta a base64
            buffered = io.BytesIO()
            output_image.save(buffered, format="PNG")
            result_base64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
            
            logger.info("Fondo eliminado exitosamente")
            return result_base64
            
        except Exception as e:
            logger.error(f"Error eliminando fondo: {str(e)}")
            raise
    def set_background_color(self, image_base64: str, color: str = '255,255,255') -> str:
        """
        Cambiar el color de fondo de una imagen.
        Primero elimina el fondo, luego rellena los píxeles transparentes con el color especificado.
        
        Args:
            image_base64 (str): Cadena de imagen codificada en base64
            color (str): Color en formato RGB separado por comas (ej: '255,255,255' para blanco)
            
        Returns:
            str: Imagen codificada en base64 con nuevo color de fondo
        """
        try:
            logger.info(f"Cambiando color de fondo a: {color}")
            
            # Paso 1: Eliminar fondo primero
            removed_bg_base64 = self.remove_background(image_base64)
            
            # Paso 2: Cargar la imagen transparente
            image_data = base64.b64decode(removed_bg_base64)
            image = Image.open(io.BytesIO(image_data)).convert("RGBA")
            
            # Paso 3: Convertir color RGB de string a tupla
            color_rgb = self._rgb_string_to_tuple(color)
            
            # Paso 4: Reemplazar píxeles transparentes con el color especificado
            data = image.getdata()
            new_data = []
            
            for item in data:
                # Si el píxel es transparente (alfa < 128), reemplazar con color de fondo
                if item[3] < 128:  # Canal alfa
                    new_data.append((*color_rgb, 255))  # Agregar opacidad completa
                else:
                    new_data.append(item)
            
            # Paso 5: Crear nueva imagen con fondo coloreado
            result = Image.new("RGBA", image.size)
            result.putdata(new_data)
            result = result.convert("RGB")  # Remover canal alfa
            
            # Paso 6: Convertir de vuelta a base64
            output_buffer = io.BytesIO()
            result.save(output_buffer, format="JPEG", quality=95)
            result_base64 = base64.b64encode(output_buffer.getvalue()).decode('utf-8')
            
            logger.info("Color de fondo cambiado exitosamente")
            return result_base64
        except Exception as e:
            logger.error(f"Error cambiando color de fondo: {str(e)}")
            raise
    
    def _rgb_string_to_tuple(self, rgb_string: str) -> tuple:
        """
        Convertir string RGB a tupla.
        
        Args:
            rgb_string (str): String RGB separado por comas (ej: '255,255,255')
            
        Returns:
            tuple: Valores RGB (r, g, b)
        """
        try:
            rgb_values = rgb_string.split(',')
            return tuple(int(value.strip()) for value in rgb_values)
        except (ValueError, AttributeError) as e:
            logger.warning(f"Error parsing RGB string '{rgb_string}', using white as default: {e}")
            return (255, 255, 255)  # Default to white if parsing fails
