"""
Modelos Mock para ArtAlchemy.

Este módulo contiene implementaciones mock de todos los modelos para pruebas.
"""
import os
import base64
import logging

logger = logging.getLogger(__name__)

def _load_dummy_asset_base64(filename):
    """Cargar un archivo de asset ficticio como base64"""
    asset_path = os.path.join(os.path.dirname(__file__), 'tests', 'assets', filename)
    try:
        with open(asset_path, 'rb') as f:
            return base64.b64encode(f.read()).decode('utf-8')
    except FileNotFoundError:
        logger.warning(f"Asset ficticio {filename} no encontrado, devolviendo datos mock")
        return "mock_base64_data"

def remove(image_data):
    """Función mock de eliminación de fondo usando PNG de prueba"""
    return _load_dummy_asset_base64('test_anaglyph.png')

class StereoscopyGenerator:
    """StereoscopyGenerator para pruebas."""
    
    def generate_stereo(self, *args, **kwargs):
        """Generación mock de estereoscopía usando asset de prueba apropiado"""
        settings = args[2] if len(args) > 2 else kwargs.get('settings', {})
        file_type = settings.get('fileType', 'side-by-side')
        
        if file_type == 'wiggle-gif':
            return _load_dummy_asset_base64('test_wiggly.gif')
        elif file_type == 'anaglyph':
            return _load_dummy_asset_base64('test_anaglyph.png')
        else:
            return _load_dummy_asset_base64('test_sidebyside.jpg')

class StickerGenerator:
    """StickerGenerator para pruebas."""
    
    def generate_stickers(self, *args, **kwargs):
        """Generación mock de stickers usando assets de stickers de prueba"""
        return [
            _load_dummy_asset_base64('test_sticker_1.png'),
            _load_dummy_asset_base64('test_sticker_2.png')
        ]

class StyleTransfer:
    """StyleTransfer mock para pruebas."""
    
    def apply_style(self, *args, **kwargs):
        """Transferencia de estilo mock usando resultado NST de prueba"""
        return _load_dummy_asset_base64('test_nst.jpg')

class PortraitAnimator:
    """PortraitAnimator mock para pruebas."""
    
    def animate(self, *args, **kwargs):
        """Animación de retrato mock usando video de prueba"""
        return _load_dummy_asset_base64('test_portrait.mp4')

class ImageUpscaler:
    """ImageUpscaler mock para pruebas."""
    
    def upscale(self, *args, **kwargs):
        """Aumento de resolución de imagen mock usando resultado de prueba"""
        return _load_dummy_asset_base64('test_nst.jpg')

class BackgroundEditor:
    """BackgroundEditor mock para pruebas."""
    
    def remove_background(self, image_data):
        """Función mock de eliminación de fondo."""
        return _load_dummy_asset_base64('test_nst.jpg')
    
    def set_background_color(self, image_data, color='255,255,255'):
        """Función mock de cambio de color de fondo."""
        logger.info(f"Mock: Estableciendo color de fondo a {color}")
        return _load_dummy_asset_base64('test_nst.jpg')
