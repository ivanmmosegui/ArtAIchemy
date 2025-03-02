

import numpy as np
import matplotlib.pyplot as plt
import tensorflow as tf
import tensorflow_hub as hub
import cv2
import base64
from io import BytesIO
from PIL import Image

def apply_nst(content: str, style: str):

    # Obtener tensores a partir de los base64 de las imagenes recibidas como parametros
    content_tensor = load_img(content)
    style_tensor = load_img(style)
    
    # Cargar modelo de NST
    hub_module = hub.load('https://tfhub.dev/google/magenta/arbitrary-image-stylization-v1-256/2')

    # Aplicar NST (Neural Style Transfer)
    outputs = hub_module(tf.constant(content_tensor), tf.constant(style_tensor))
    stylized_image = outputs[0]

    # Visualizar las imágenes (inputs y resultado)
    plt.figure(figsize=(10, 10))

    plt.subplot(1, 3, 1)
    plt.imshow(content_tensor[0] * 0.5 + 0.5)
    plt.title("Content Image")

    plt.subplot(1, 3, 2)
    plt.imshow(style_tensor[0] * 0.5 + 0.5)
    plt.title("Style Image")

    plt.subplot(1, 3, 3)
    plt.imshow(stylized_image[0] * 0.5 + 0.5)
    plt.title("NST Result")

    plt.show()

    # Descargar el resultado
    cv2.imwrite('nst-result.jpg', cv2.cvtColor(np.array(stylized_image[0] * 255, np.uint8), cv2.COLOR_RGB2BGR))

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
