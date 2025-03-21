import cv2
import numpy as np
import os
from PIL import Image

def crop(image: Image, mask: Image, index: int = 0) -> Image:
    cropped_image_array = apply_mask(image, mask)
    centered_image = center_image(cropped_image_array)
    return centered_image

def center_image(image_array: np.ndarray) -> Image:
    
    # Encontrar pixeles no transparentes (se asume que llega un array de un png que hay que centrar)
    non_zero_pixels = np.argwhere(image_array[:, :, 3] != 0)
    
    # Bounding box de pixeles no transparentes (top, left, bottom, right)
    (top, left), (bottom, right) = non_zero_pixels.min(axis=0), non_zero_pixels.max(axis=0)
    
    # Slicing del array con la bounding box (imagen recortada, pero aun no es cuadrada)
    cropped_image = image_array[top:bottom+1, left:right+1]

    # Calcular dimension maxima entre alto y ancho para calcular padding (en los cuatro lados)
    max_dim = max(cropped_image.shape[:2])
    
    # Calcular padding para lados verticales y horizontales
    pad_vertical = (max_dim - cropped_image.shape[0]) // 2
    pad_horizontal = (max_dim - cropped_image.shape[1]) // 2
    
    # Aplicar padding con np.pad
    padded_image = np.pad(
        cropped_image, 
        ((pad_vertical, max_dim - cropped_image.shape[0] - pad_vertical),
         (pad_horizontal, max_dim - cropped_image.shape[1] - pad_horizontal),
         (0, 0)),
        mode='constant', 
        constant_values=(0, 0) # Rellenar con pixeles "vacios"
    )

    return Image.fromarray(padded_image).convert('RGBA')


def apply_mask(image: Image, mask: Image, index: int = 0) -> np.ndarray:
    # Convertir a NumPy
    image = np.array(image)
    mask = np.array(mask)
    mask = mask[:, :, 0]  # Solo necesitamos un canal

    # Pixeles por debajo de 128 a 0, por encima a 255
    _, mask = cv2.threshold(mask, 128, 255, cv2.THRESH_BINARY)
    alpha = mask.astype(np.uint8) # Convertir a uint8 (formato tipico de pixeles de imagenes)

    # La mascara sera el canal alpha de la imagen (si no hay alpha porque es RGB, añadirlo)
    if image.shape[2] == 3: # RGB (añadir alpha)
        r, g, b = cv2.split(image)
        rgba = cv2.merge([r, g, b, alpha])
    elif image.shape[2] == 4: # RGBA (modificar alpha existente)
        r, g, b, _ = cv2.split(image)
        rgba = cv2.merge([r, g, b, alpha])

    return rgba
