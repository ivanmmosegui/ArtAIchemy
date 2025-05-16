import numpy as np
import tensorflow as tf
import tensorflow_hub as hub
import base64
from io import BytesIO
from PIL import Image
import os
import shutil

import cv2
import PIL.Image
import re
import tempfile


class StyleTransfer:
    def __init__(self):
        print("Inicializando modelo StyleTransfer...")
        # Establecer directorio caché por defecto
        self.set_hub_cache()
        
        # Cargar el modelo una vez durante la inicialización
        self.load_model()
        print("Modelo StyleTransfer inicializado")
        
    def set_hub_cache(self):
        """
        Configurar caché de TensorFlow Hub para evitar conflictos de versiones
        """
        # Definir un directorio caché personalizado para los modelos de TensorFlow Hub
        temp_dir = tempfile.mkdtemp()
        os.environ['TFHUB_CACHE_DIR'] = temp_dir
        
    def load_model(self):
        """
        Cargar el modelo de transferencia de estilo una vez
        """
        # Cargar el modelo
        self.model = hub.load('https://tfhub.dev/google/magenta/arbitrary-image-stylization-v1-256/2')
        
    def apply_style(self, content_image_base64, style_image_base64):
        """
        Aplicar la transferencia de estilo
        """
        # Decodificar cadenas base64
        content_img = self._load_img(content_image_base64)
        style_img = self._load_img(style_image_base64)
        
        # Convertir a tensores
        content_image = self._preprocess_image(content_img)
        style_image = self._preprocess_image(style_img, target_size=(256, 256))
        
        # Aplicar transferencia de estilo
        stylized_image = self.model(tf.constant(content_image), tf.constant(style_image))[0]
        
        # Convertir el tensor a imagen
        stylized_image = np.array(stylized_image * 255, dtype=np.uint8)
        
        # Convertir a base64
        return self._image_to_base64(stylized_image)
    
    def _load_img(self, base64_string):
        """
        Decodificar base64 a imagen
        """
        img_data = base64.b64decode(base64_string)
        return PIL.Image.open(BytesIO(img_data))
    
    def _preprocess_image(self, img, target_size=None):
        """
        Convertir imagen a tensor adecuado para el modelo
        """
        if target_size:
            img = img.resize(target_size)
        
        # Convertir a array numpy y normalizar
        img_array = np.array(img) / 255.0
        
        # Añadir dimensión de lote
        return img_array[np.newaxis, ...].astype(np.float32)
    
    def _image_to_base64(self, image_array):
        """
        Convertir array numpy a cadena base64
        """
        img = PIL.Image.fromarray(image_array)
        buffered = BytesIO()
        img.save(buffered, format="JPEG")
        return base64.b64encode(buffered.getvalue()).decode('utf-8')


# Para compatibilidad hacia atrás
def apply_nst(content_image_base64, style_image_base64):
    """
    Función legada que usa la clase StyleTransfer
    """
    style_transfer = StyleTransfer()
    return style_transfer.apply_style(content_image_base64, style_image_base64)
