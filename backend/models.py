"""
Model initialization and management for ArtAlchemy Backend.

This module handles the conditional loading of real AI models vs mock models
based on the TESTING environment variable.
"""
import logging
import os

print("models.py: Starting import")

logger = logging.getLogger(__name__)

# Global model instances
_models = None

TESTING = os.environ.get('TESTING', 'False').lower() in ['true', '1', 'yes']
logger.info(f"models.py: TESTING = {TESTING}")
logger.info(f"models.py: TESTING env var = '{os.environ.get('TESTING')}'")
logger.info(f"models.py: PORT env var = '{os.environ.get('PORT')}'")

def initialize_models():
    """Initialize AI models based on testing mode"""
    global _models
    
    logger.info("models.py: initialize_models() called")
    logger.info(f"models.py: TESTING = {TESTING}")
    logger.info(f"models.py: TESTING env var = '{os.environ.get('TESTING')}'")
    logger.info(f"models.py: PORT env var = '{os.environ.get('PORT')}'")
    
    if _models is not None:
        logger.info("models.py: Models already initialized, returning existing")
        return _models
    
    if not TESTING:
        # Real implementation with actual AI models        logger.info("models.py: Loading REAL models")
        logger.info("Initializing AI models...")
        try:
            from options.stereo import StereoscopyGenerator
            from options.stickers import StickerGenerator
            from options.nst import StyleTransfer
            from options.upscaling import ImageUpscaler
            from options.bg_editor import BackgroundEditor
            from options.portrait_animation import PortraitAnimator
            
            _models = {
                'stereo_generator': StereoscopyGenerator(),
                'sticker_generator': StickerGenerator(),
                'style_transfer': StyleTransfer(),
                # 'upscaler': ImageUpscaler(),  # Currently commented out
                'portrait_animator': PortraitAnimator(),
                'bg_editor': BackgroundEditor()
            }
            logger.info("All models initialized successfully")
            
        except Exception as e:
            logger.info(f"models.py: ERROR loading real models: {e}")
            logger.error(f"Error initializing models: {str(e)}")
            raise
    else:
        # Mock implementation for testing        logger.info("models.py: Loading MOCK models")
        logger.info("Running in test mode with mock implementations")
        try:
            from mock_models import (StereoscopyGenerator, StickerGenerator, 
                                   StyleTransfer, PortraitAnimator, remove, BackgroundEditor)
            
            _models = {
                'stereo_generator': StereoscopyGenerator(),
                'sticker_generator': StickerGenerator(),
                'style_transfer': StyleTransfer(),
                # 'upscaler': ImageUpscaler(),  # Keep commented out to match real implementation
                'portrait_animator': PortraitAnimator(),
                'bg_editor': BackgroundEditor(),
                'remove': remove
            }
            print("models.py: Mock models loaded successfully")
        except Exception as e:
            print(f"models.py: ERROR loading mock models: {e}")
            raise
    
    return _models

def get_models():
    """Get the initialized models. Initialize if not already done."""
    logger.info("models.py: get_models() called")
    if _models is None:
        return initialize_models()
    return _models

def get_model(model_name):
    """Get a specific model by name"""
    logger.info(f"models.py: get_model('{model_name}') called")
    models = get_models()
    
    # DEBUG: Print what's actually in the models dictionary
    logger.info(f"models.py: Available models: {list(models.keys())}")
    for key, value in models.items():
        logger.info(f"models.py: {key} -> {type(value)} from {type(value).__module__}")
    
    if model_name not in models:
        raise ValueError(f"Model '{model_name}' not found. Available models: {list(models.keys())}")
    
    model = models[model_name]
    logger.info(f"models.py: Returning {model_name}: {type(model)} from {type(model).__module__}")
    return model

def get_stereo_generator():
    return get_model('stereo_generator')

def get_sticker_generator():
    return get_model('sticker_generator')

def get_style_transfer():
    return get_model('style_transfer')

def get_portrait_animator():
    return get_model('portrait_animator')

def get_bg_remove():
    return get_model('remove')

def get_bg_editor():
    return get_model('bg_editor')

def are_models_loaded():
    """Check if models are loaded and ready"""
    return _models is not None

print("models.py: Import completed")