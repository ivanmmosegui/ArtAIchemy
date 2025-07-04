import os
import base64
import logging

logger = logging.getLogger(__name__)

def _load_dummy_asset_base64(filename):
    """Load a dummy asset file as base64"""
    asset_path = os.path.join(os.path.dirname(__file__), 'tests', 'assets', filename)
    try:
        with open(asset_path, 'rb') as f:
            return base64.b64encode(f.read()).decode('utf-8')
    except FileNotFoundError:
        logger.warning(f"Dummy asset {filename} not found, returning mock data")
        return "mock_base64_data"

def remove(image_data):
    """Mock background removal function using dummy PNG"""
    return _load_dummy_asset_base64('test_anaglyph.png')

class StereoscopyGenerator:
    def generate_stereo(self, *args, **kwargs):
        """Mock stereoscopy generation using appropriate dummy asset"""
        settings = args[2] if len(args) > 2 else kwargs.get('settings', {})
        file_type = settings.get('fileType', 'side-by-side')
        
        if file_type == 'wiggle-gif':
            return _load_dummy_asset_base64('test_wiggly.gif')
        elif file_type == 'anaglyph':
            return _load_dummy_asset_base64('test_anaglyph.png')
        else:
            return _load_dummy_asset_base64('test_sidebyside.jpg')

class StickerGenerator:
    def generate_stickers(self, *args, **kwargs):
        """Mock sticker generation using dummy sticker assets"""
        return [
            _load_dummy_asset_base64('test_sticker_1.png'),
            _load_dummy_asset_base64('test_sticker_2.png')
        ]

class StyleTransfer:
    def apply_style(self, *args, **kwargs):
        """Mock style transfer using dummy NST result"""
        return _load_dummy_asset_base64('test_nst.jpg')

class ImageUpscaler:
    def upscale(self, *args, **kwargs):
        """Mock image upscaling using dummy upscaled result"""
        return _load_dummy_asset_base64('test_anaglyph.png')

class PortraitAnimator:
    def animate(self, *args, **kwargs):
        """Mock portrait animation using dummy video"""
        return _load_dummy_asset_base64('test_portrait.mp4')

class BackgroundEditor:
    """Mock background editor for testing."""
    
    def remove_background(self, image_data):
        """Mock background removal function."""
        return _load_dummy_asset_base64('test_anaglyph.png')
    
    def set_background_color(self, image_data, color='255,255,255'):
        """Mock background color change function."""
        logger.info(f"Mock: Setting background color to {color}")
        return _load_dummy_asset_base64('test_anaglyph.png')
