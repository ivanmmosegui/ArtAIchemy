"""
Generador de Estereoscopía para ArtAlchemy.

Este módulo proporciona funcionalidad para crear imágenes estereoscópicas incluyendo side-by-side, anaglifos y GIFs wiggle.
"""
import cv2
import numpy as np
import base64
from PIL import Image, ImageOps
from io import BytesIO

import logging

from stereoscopy import create_side_by_side_image, fix_orientation, auto_align, create_anaglyph, squash

logger = logging.getLogger(__name__)

class StereoscopyGenerator:
    """
    Una clase para generar diferentes tipos de imágenes estereoscópicas.
    """
    
    def __init__(self):
        """Inicializar el StereoscopyGenerator (simplemente avisa de que se puede usar)."""
        logger.info("StereoscopyGenerator listo")

    def generate_stereo(self, image_base64, pair_image_base64, settings):
        """
        Generar imagen estereoscópica a partir de dos imágenes.
        
        Args:
            image_base64 (str): Primera imagen codificada en base64
            pair_image_base64 (str): Segunda imagen codificada en base64
            settings (dict): Configuración para el tipo de estereoscopía
            
        Returns:
            str: Imagen estereoscópica codificada en base64
        """
        print("Ajustes:", settings)
        
        img1_data = base64.b64decode(image_base64)
        img2_data = base64.b64decode(pair_image_base64)
        
        img1 = Image.open(BytesIO(img1_data)).convert('RGB')
        img2 = Image.open(BytesIO(img2_data)).convert('RGB')
        
        return self.merge_pair(img1, img2, settings)

    def merge_pair(self, left_image : Image, right_image : Image, settings: dict):
        """
        Combinar par de imágenes según la configuración especificada.
        
        Args:
            left_image (Image): Imagen izquierda
            right_image (Image): Imagen derecha
            settings (dict): Configuración del tipo de combinación
            
        Returns:
            str: Imagen combinada codificada en base64
        """
        result: Image = None
        fileType = settings.get("fileType")

        images = [left_image, right_image]

        for i in range(len(images)):
            images[i] = fix_orientation(images[i])
            
            if images[i].mode not in ("RGB", "RGBA"):
                images[i] = images[i].convert("RGBA")

        if fileType == "side-by-side":
            div_width = settings.get("dividerWidth", 0)
            is_horizontal = settings.get("mode") in ["cross-eye", "parallel"]
            squash_enabled = settings.get("squash", False)
            border = settings.get("border")
            borderWidth = border['width']
            borderColor = border['color']
            borderColorRGBA = (borderColor['r'], borderColor['g'], borderColor['b'], int(borderColor['a'] * 255))

            if squash_enabled:
                for i in range(len(images)):
                    images[i] = squash(images[i], is_horizontal)
                            
            mode = settings.get("mode")
            result = self.create_divided_side_by_side_image(images, mode, div_width, borderColorRGBA)
            
        elif fileType == "anaglyph":
            method = settings.get("method")
            colorScheme = settings.get("colorScheme")
            lumaCoding = settings.get("lumaCoding")
            anaglyph_image = create_anaglyph(images=(left_image, right_image), method=method, color_scheme=colorScheme, luma_coding=lumaCoding)
            
            buffered = BytesIO()
            anaglyph_image.save(buffered, format="PNG")
            anaglyph_image_base64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
            return anaglyph_image_base64
        
        elif fileType == "wiggle-gif":
            duration = settings.get("duration", 200)
            
            images = auto_align(images)

            crop_box = self.get_common_crop_box(images)
            images = [image.crop(crop_box) for image in images]
            for i in range(len(images)):
                images[i].save(f"image_{i}.png", format="PNG")
            images += list(reversed(images))

            gif_buffer = BytesIO()
            images[0].save(gif_buffer, format="GIF", save_all=True, loop=0,
                        duration=duration,
                        append_images=images[1:])
            gif_buffer.seek(0)
            gif_base64 = base64.b64encode(gif_buffer.getvalue()).decode("utf-8")
            with open("test.gif", "wb") as f:
                f.write(gif_buffer.getvalue())
            return gif_base64
        
        result = ImageOps.expand(result, borderWidth, fill=borderColorRGBA)
        background_image = Image.new(
            "RGBA", result.size, borderColorRGBA)
        if result.mode != "RGBA":
            result = result.convert("RGBA")
        result = Image.alpha_composite(background_image, result)

        buffered = BytesIO()
        result.save(buffered, format="PNG")
        result_base64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
        return result_base64
    
    @staticmethod
    def create_stereo_pair(image, shift_ratio=0.01, vertical_shift_ratio=0.005):
        """
        Crear par estereoscópico a partir de una sola imagen.
        
        Args:
            image: Imagen base
            shift_ratio (float): Ratio de desplazamiento horizontal
            vertical_shift_ratio (float): Ratio de desplazamiento vertical
            
        Returns:
            Image: Imagen derecha generada
        """
        # Mover imagen a la izquierda
        image_np = np.array(image)
        rows, cols, _ = image_np.shape
        shift_pixels = int(cols * shift_ratio)
        vertical_shift_pixels = int(rows * vertical_shift_ratio)
        # Matriz de transformación (OpenCV requiere 2x3 para simplificar, ya que la última fila no afecta)
        M = np.float32([[1, 0, -shift_pixels], [0, 1, -vertical_shift_pixels]])
        # Aplicar transformación (tamaño de la imagen es igual al original)
        right_image_np = cv2.warpAffine(image_np, M, (cols, rows), borderMode=cv2.BORDER_REPLICATE)
        right_image = Image.fromarray(right_image_np)

        return right_image

    @staticmethod
    def create_divided_side_by_side_image(images, mode, div_width, borderColorRGBA):
        """
        Crear imagen side-by-side con divisor según el modo especificado.
        
        Args:
            images (list): Lista de imágenes
            mode (str): Modo de visualización ('cross-eye', 'parallel', 'over-under', 'under-over')
            div_width (int): Ancho del divisor
            borderColorRGBA (tuple): Color del borde en formato RGBA
            
        Returns:
            Image: Imagen side-by-side resultante
        """
        expand_border = (0,0,0,0)
        arg_images = images.copy()
        reverse = True
        arg_horizontal = True
        if mode == "cross-eye":
            expand_border = (0, 0, div_width, 0)
            arg_horizontal = True
            reverse = True
        elif mode == "parallel":
            expand_border = (div_width, 0, 0, 0)
            arg_horizontal = True
            reverse = False
        elif mode == "over-under":
            expand_border = (0, div_width, 0, 0)
            arg_horizontal = False
            reverse = False
        elif mode == "under-over":
            expand_border = (0, 0, 0, div_width)
            arg_horizontal = False
            reverse = True
        arg_images[-1] = ImageOps.expand(arg_images[-1], expand_border, fill=borderColorRGBA)
        arg_images[-1].save(f"image_1.png", format="PNG")
        arg_images = arg_images[::-1] if reverse else arg_images
        result = create_side_by_side_image(images=arg_images, horizontal=arg_horizontal)
        return result

    @staticmethod
    def get_common_crop_box(images):
        """
        Para los gifs, obtiene la interseccion entre ambas imagenes
        para evitar ver franjas negras intermitentes.
        
        Args:
            images (list): Lista de imágenes (dos)
            
        Returns:
            tuple: Coordenadas de la caja de recorte (x0, y0, x1, y1)
            
        Raises:
            ValueError: Si las imágenes no tienen regiones comunes
        """
        common_mask = np.ones_like(np.array(images[0].convert('L')), dtype=bool)

        for img in images:
            gray = np.array(img.convert('L'))
            mask = gray > 0
            common_mask &= mask

        coords = np.argwhere(common_mask)
        
        if coords.size == 0:
            raise ValueError("Las imágenes no tienen regiones comunes")

        y0, x0 = coords.min(axis=0)
        y1, x1 = coords.max(axis=0) + 1

        return (x0, y0, x1, y1)