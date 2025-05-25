import pytest
import sys
import os
from unittest.mock import MagicMock

# Ajustar la ruta de importación para acceder a app.py desde el directorio backend
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

# Simular automáticamente los modelos de IA para evitar cargarlos durante las pruebas
@pytest.fixture(autouse=True)
def mock_ai_models(monkeypatch):
    """
    Simula todas las inicializaciones de modelos de IA para evitar la carga real durante las pruebas.
    Esto se aplica a todas las pruebas automáticamente.
    """
    class MockStereoscopyGenerator:
        def generate_stereo(self, *args, **kwargs):
            return "mocked_stereo_result"
    
    class MockStickerGenerator:
        def generate_stickers(self, *args, **kwargs):
            return ["mocked_sticker_1", "mocked_sticker_2"]
    
    class MockStyleTransfer:
        def apply_style(self, *args, **kwargs):
            return "mocked_style_transfer_result"
    
    class MockPortraitAnimator:
        def animate(self, *args, **kwargs):
            return "mocked_animation_result"
    
    monkeypatch.setattr("options.stereo.StereoscopyGenerator", MockStereoscopyGenerator)
    monkeypatch.setattr("options.stickers.StickerGenerator", MockStickerGenerator)
    monkeypatch.setattr("options.nst.StyleTransfer", MockStyleTransfer)
    monkeypatch.setattr("options.portrait_animation.PortraitAnimator", MockPortraitAnimator)
    monkeypatch.setattr("options.bg_removing.remove", lambda *args: "mocked_bg_remove_result")
