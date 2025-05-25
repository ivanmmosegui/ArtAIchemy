import pytest
import json
import base64
import sys
import os
from unittest.mock import MagicMock

sys.modules['cv2'] = MagicMock()
sys.modules['numpy'] = MagicMock()
sys.modules['matplotlib'] = MagicMock()
sys.modules['PIL'] = MagicMock()
sys.modules['rembg'] = MagicMock()
sys.modules['tensorflow'] = MagicMock()
sys.modules['tensorflow_hub'] = MagicMock()
sys.modules['stereoscopy'] = MagicMock()
sys.modules['torch'] = MagicMock()
sys.modules['torchvision'] = MagicMock()

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from app import app, MAIN_IMAGE_NAME, NST_IMAGE_NAME, STEREOSCOPY_IMAGE_NAME, PORTRAIT_ANIMATION_VIDEO

# Datos simulados para pruebas
MOCK_BASE64_IMAGE = "mocked_base_image"
MOCK_RESPONSE = "mocked_response_data"
MOCK_PREFIX = "data:image/png;base64"

@pytest.fixture
def client():
    """Cliente de prueba para la aplicación Flask"""
    app.config.update({"TESTING": True})
    with app.test_client() as client:
        yield client

# Crear funciones simuladas que se utilizarán en las pruebas
class MockFunctions:
    @staticmethod
    def mock_remove(image_data):
        return MOCK_RESPONSE
    
    @staticmethod
    def mock_remove_error(image_data):
        raise Exception("Error de prueba")
    
    @staticmethod
    def mock_apply_style(content_image, style_image):
        return MOCK_RESPONSE
        
    @staticmethod
    def mock_apply_style_error(content_image, style_image):
        raise Exception("Error de prueba")
    
    @staticmethod
    def mock_generate_stickers(image_data, boxes, green_points, red_points):
        return [MOCK_RESPONSE]
        
    @staticmethod
    def mock_generate_stickers_error(image_data, boxes, green_points, red_points):
        raise Exception("Error de prueba")
    
    @staticmethod
    def mock_generate_stereo(image_data, pair_image, settings):
        return MOCK_RESPONSE
        
    @staticmethod
    def mock_generate_stereo_error(image_data, pair_image, settings):
        raise Exception("Error de prueba")
    
    @staticmethod
    def mock_animate(image_data, video_data):
        return MOCK_RESPONSE
    
    @staticmethod
    def mock_animate_none(image_data, video_data):
        return None
        
    @staticmethod
    def mock_animate_error(image_data, video_data):
        raise Exception("Error de prueba")

@pytest.fixture
def mock_bg_remove(monkeypatch):
    """Simular la función de eliminación de fondo"""
    monkeypatch.setattr("app.remove", MockFunctions.mock_remove)
    
@pytest.fixture
def mock_bg_remove_error(monkeypatch):
    """Simular la función de eliminación de fondo con error"""
    monkeypatch.setattr("app.remove", MockFunctions.mock_remove_error)

@pytest.fixture
def mock_style_transfer(monkeypatch):
    """Simular la función de transferencia de estilo"""
    from app import style_transfer  # Importa la instancia real
    monkeypatch.setattr(style_transfer, "apply_style", MockFunctions.mock_apply_style)

@pytest.fixture
def mock_style_transfer_error(monkeypatch):
    """Simular la función de transferencia de estilo con error"""
    from app import style_transfer  # Importa la instancia real
    monkeypatch.setattr(style_transfer, "apply_style", MockFunctions.mock_apply_style_error)

@pytest.fixture
def mock_sticker_generator(monkeypatch):
    """Simular la función del generador de stickers"""
    monkeypatch.setattr("app.sticker_generator.generate_stickers", MockFunctions.mock_generate_stickers)

@pytest.fixture
def mock_sticker_generator_error(monkeypatch):
    """Simular la función del generador de stickers con error"""
    monkeypatch.setattr("app.sticker_generator.generate_stickers", MockFunctions.mock_generate_stickers_error)

@pytest.fixture
def mock_stereo_generator(monkeypatch):
    """Simular la función del generador de estereoscopía"""
    monkeypatch.setattr("app.stereo_generator.generate_stereo", MockFunctions.mock_generate_stereo)

@pytest.fixture
def mock_stereo_generator_error(monkeypatch):
    """Simular la función del generador de estereoscopía con error"""
    monkeypatch.setattr("app.stereo_generator.generate_stereo", MockFunctions.mock_generate_stereo_error)

@pytest.fixture
def mock_portrait_animator(monkeypatch):
    """Simular la función del animador de retratos"""
    monkeypatch.setattr("app.portrait_animator.animate", MockFunctions.mock_animate)

@pytest.fixture
def mock_portrait_animator_none(monkeypatch):
    """Simular la función del animador de retratos que devuelve None"""
    monkeypatch.setattr("app.portrait_animator.animate", MockFunctions.mock_animate_none)

@pytest.fixture
def mock_portrait_animator_error(monkeypatch):
    """Simular la función del animador de retratos con error"""
    monkeypatch.setattr("app.portrait_animator.animate", MockFunctions.mock_animate_error)

# Prueba de ruta básica
def test_get_data(client):
    """Probar el endpoint básico de la API de datos"""
    response = client.get('/api/data')
    assert response.status_code == 200
    assert response.json == {'message': 'Hello from Python backend!'}

# ===== Pruebas de Eliminación de Fondo =====
def test_bg_remove_success(client, mock_bg_remove):
    """Probar eliminación de fondo exitosa"""
    response = client.post('/api/bg_remove', 
                          json={MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}"})
    
    assert response.status_code == 200
    assert response.json == {'base64': f"{MOCK_PREFIX},{MOCK_RESPONSE}"}

def test_bg_remove_missing_data(client):
    """Probar eliminación de fondo con datos faltantes"""
    response = client.post('/api/bg_remove', json={})
    assert response.status_code == 400
    assert 'error' in response.json

def test_bg_remove_exception(client, mock_bg_remove_error):
    """Probar eliminación de fondo con una excepción"""
    response = client.post('/api/bg_remove',
                          json={MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}"})
    
    assert response.status_code == 500
    assert 'error' in response.json

# ===== Pruebas de Transferencia de Estilo Neural =====
def test_nst_success(client, mock_style_transfer):
    """Probar transferencia de estilo neural exitosa"""
    response = client.post('/api/nst', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              NST_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}"
                          })
    
    assert response.status_code == 200
    assert response.json == {'base64': f"{MOCK_PREFIX},{MOCK_RESPONSE}"}

def test_nst_missing_data(client):
    """Probar transferencia de estilo neural con datos faltantes"""
    response = client.post('/api/nst', json={})
    assert response.status_code == 400
    assert 'error' in response.json

def test_nst_exception(client, mock_style_transfer_error):
    """Probar transferencia de estilo neural con una excepción"""
    response = client.post('/api/nst', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              NST_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}"
                          })
    
    assert response.status_code == 500
    assert 'error' in response.json

# ===== Pruebas de Generación de Stickers =====
def test_stickers_success(client, mock_sticker_generator):
    """Probar generación de stickers exitosa"""
    response = client.post('/api/stickers', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              'boxes': [],
                              'greenPoints': [],
                              'redPoints': []
                          })
    
    assert response.status_code == 200
    assert response.json == {'base64List': [f"data:image/png;base64,{MOCK_RESPONSE}"]}

def test_stickers_missing_data(client):
    """Probar generación de stickers con datos faltantes"""
    response = client.post('/api/stickers', json={})
    assert response.status_code == 400
    assert 'error' in response.json

def test_stickers_exception(client, mock_sticker_generator_error):
    """Probar generación de stickers con una excepción"""
    response = client.post('/api/stickers', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              'boxes': [],
                              'greenPoints': [],
                              'redPoints': []
                          })
    
    assert response.status_code == 500
    assert 'error' in response.json

# ===== Pruebas de Generación de Estereoscopía =====
def test_stereoscopy_success(client, mock_stereo_generator):
    """Probar generación de estereoscopía exitosa"""
    response = client.post('/api/stereoscopy', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              STEREOSCOPY_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}"
                          })
    
    assert response.status_code == 200
    assert response.json == {'base64': f"{MOCK_PREFIX},{MOCK_RESPONSE}"}

def test_stereoscopy_wiggle_gif(client, mock_stereo_generator):
    """Probar generación de estereoscopía con tipo wiggle-gif"""
    response = client.post('/api/stereoscopy', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              STEREOSCOPY_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              "fileType": "wiggle-gif"
                          })
    
    assert response.status_code == 200
    assert response.json == {'base64': f"data:image/gif;base64,{MOCK_RESPONSE}"}

def test_stereoscopy_missing_data(client):
    """Probar generación de estereoscopía con datos faltantes"""
    response = client.post('/api/stereoscopy', json={})
    assert response.status_code == 400
    assert 'error' in response.json

def test_stereoscopy_exception(client, mock_stereo_generator_error):
    """Probar generación de estereoscopía con una excepción"""
    response = client.post('/api/stereoscopy', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              STEREOSCOPY_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}"
                          })
    
    assert response.status_code == 500
    assert 'error' in response.json

# ===== Pruebas de Animación de Retratos =====
def test_portrait_animation_success(client, mock_portrait_animator):
    """Probar animación de retratos exitosa"""
    response = client.post('/api/portrait_animation', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              PORTRAIT_ANIMATION_VIDEO: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}"
                          })
    
    assert response.status_code == 200
    assert response.json == {'base64': f"{MOCK_PREFIX},{MOCK_RESPONSE}"}

def test_portrait_animation_failure(client, mock_portrait_animator_none):
    """Probar animación de retratos con fallo en la generación"""
    response = client.post('/api/portrait_animation', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              PORTRAIT_ANIMATION_VIDEO: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}"
                          })
    
    assert response.status_code == 500
    assert 'error' in response.json

def test_portrait_animation_missing_data(client):
    """Probar animación de retratos con datos faltantes"""
    response = client.post('/api/portrait_animation', json={})
    assert response.status_code == 400
    assert 'error' in response.json

def test_portrait_animation_exception(client, mock_portrait_animator_error):
    """Probar animación de retratos con una excepción"""
    response = client.post('/api/portrait_animation', 
                          json={
                              MAIN_IMAGE_NAME: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}",
                              PORTRAIT_ANIMATION_VIDEO: f"{MOCK_PREFIX},{MOCK_BASE64_IMAGE}"
                          })
    
    assert response.status_code == 500
    assert 'error' in response.json