

import numpy as np
import tensorflow as tf
import tensorflow_hub as hub
import base64
from io import BytesIO
from PIL import Image
import os
import shutil

# Especificar la carpeta de cache para TensorFlow Hub (path relativo al directorio actual, mas facil para despliegue)
cache_dir = os.path.join(os.path.dirname(__file__), 'tfhub_modules')
os.environ['TFHUB_CACHE_DIR'] = cache_dir

def apply_nst(content: str, style: str):
    
    # Borrar cache de TensorFlow Hub antes de usar (para evitar errores de versiones)
    if os.path.exists(cache_dir):
        shutil.rmtree(cache_dir)

    # Obtener tensores a partir de los base64 de las imagenes recibidas como parametros
    content_tensor = load_img(content)
    style_tensor = load_img(style)
    
    # Cargar modelo de NST
    hub_module = hub.load('https://tfhub.dev/google/magenta/arbitrary-image-stylization-v1-256/2')

    # Aplicar NST (Neural Style Transfer)
    outputs = hub_module(tf.constant(content_tensor), tf.constant(style_tensor))
    stylized_image = outputs[0]

    # Convertir el resultado a base64
    stylized_image_np = stylized_image[0].numpy()
    stylized_image_pil = Image.fromarray((stylized_image_np * 255).astype(np.uint8))
    buffered = BytesIO()
    stylized_image_pil.save(buffered, format="JPEG")
    stylized_image_base64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    return stylized_image_base64

def load_img(base64_img):
  # Convertir la imagen base64 a un array NumPy
  img_data = base64.b64decode(base64_img)
  img = Image.open(BytesIO(img_data))
  img = img.convert('RGB')
  img = np.array(img)

  # Convertir a tensor
  img = tf.image.convert_image_dtype(img, tf.float32)
  shape = tf.cast(tf.shape(img)[:-1], tf.float32)

  # Redimensionar la imagen
  long_dim = max(shape)
  max_dim = 512
  scale = max_dim / long_dim
  new_shape = tf.cast(shape * scale, tf.int32)
  img = tf.image.resize(img, new_shape)
  img = img[tf.newaxis, :]
  return img
