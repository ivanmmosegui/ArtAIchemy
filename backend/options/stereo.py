import cv2
import numpy as np
import base64
from PIL import Image
from io import BytesIO

from stereoscopy import AnaglyphMethod

def generate_stereo(imageBase64):
    image_data = base64.b64decode(imageBase64)
    image = Image.open(BytesIO(image_data)).convert("RGB")
    pair_image = create_stereo_pair(image)
    final_image = merge_pair(image, pair_image)
    return final_image


def create_stereo_pair(image, shift_pixels=10):
    # Mover imagen a la izquierda
    image_np = np.array(image)
    rows, cols, _ = image_np.shape
    # Matriz de transformacion (Open CV requiere 2x3 para simplificar, ya que la ultima fila no afecta)
    M = np.float32([[1, 0, -shift_pixels], [0, 1, 0]])
    # Aplicar transformacion (tamaño de la imagen es igual al original)
    right_image_np = cv2.warpAffine(image_np, M, (cols, rows))
    right_image = Image.fromarray(right_image_np)

    return right_image

def merge_pair(left_image : Image, right_image : Image):
    anaglyph_instance = AnaglyphMethod(AnaglyphMethod._DUBOIS["red-cyan"])
    anaglyph_image = anaglyph_instance.createAnaglyph(images=(left_image, right_image))
    anaglyph_image.save("final_image.png", format="PNG")
    
    buffered = BytesIO()
    anaglyph_image.save(buffered, format="PNG")
    anaglyph_image_base64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
    return anaglyph_image_base64