import torch
import numpy as np
import cv2
from PIL import Image, ImageFilter
import base64
from io import BytesIO
import os
from flask import send_file
import matplotlib
import matplotlib.pyplot as plt

from sam2.build_sam import build_sam2
from sam2.sam2_image_predictor import SAM2ImagePredictor

from stickers_utils.cropper import crop


def set_device():
    """
        Seleccionar dispositivo para ejecutar el modelo
    """

    # Si hay GPU, usarla. Si no, MPS y CPU como último recurso
    if torch.cuda.is_available():
        device = torch.device("cuda")
    elif torch.backends.mps.is_available():
        device = torch.device("mps")
    else:
        device = torch.device("cpu")

    # Configuración con cuda
    if device.type == "cuda":
        torch.autocast("cuda", dtype=torch.bfloat16).__enter__()
        if torch.cuda.get_device_properties(0).major >= 8:
            torch.backends.cuda.matmul.allow_tf32 = True
            torch.backends.cudnn.allow_tf32 = True
    return device

# Dado que Sam 2 ha sido instalado con pip install, build_sam se encuentra en node modules,
# por lo que los paths de los archivos de configuración y checkpoints serán definidos en 
# base a un directorio de referencia (REFDIR). Esto es de momento para localhost
def set_refdir():
    """
        Definir REFDIR (solo para localhost)
    """
    # Definir REFDIR (fuera del directorio de este archivo, en la raíz del backend)
    default_refdir = os.path.abspath(os.path.join(os.path.dirname(__file__), os.pardir))

    # Si REFDIR no está definido, definirlo
    current_refdir = os.getenv("REFDIR")
    if not current_refdir:
        os.environ["REFDIR"] = default_refdir

def stickers(imageBase64, boxes, greenPoints, redPoints):
    """
        Versión de stickers que utiliza SAM2 sin puntos de referencia
        (no funciona en la versión actual de SAM2)
    """
    matplotlib.use('Agg')
    set_refdir() # Definir REFDIR (solo para localhost)

    device = set_device() # cuda o cpu

    # base64 a Imagen
    binary_data = base64.b64decode(imageBase64)
    img = Image.open(BytesIO(binary_data)).convert("RGB")

    # Buscar checkpoint y configuracion en funcion de REFDIR
    refdir = os.getenv("REFDIR")
    sam2_checkpoint = os.path.join(refdir, "checkpoints", "sam2.1_hiera_l.pt")
    model_cfg = os.path.join(refdir, "sam2/sam2/configs/sam2.1/sam2.1_hiera_l.yaml")

    # Construir modelo
    sam2_model = build_sam2(model_cfg, sam2_checkpoint, device=device)

    # Crear predictor con la imagen 
    predictor = SAM2ImagePredictor(sam2_model)
    predictor.set_image(img)
    num_green_points = len(greenPoints)
    num_red_points = len(redPoints)

    greenPoints = np.array(greenPoints).reshape(-1, 2)
    redPoints = np.array(redPoints).reshape(-1, 2)


    if num_green_points > 0 and num_red_points > 0:
        input_points = np.concatenate((greenPoints, redPoints), axis=0)
        labels = np.concatenate((np.ones(num_green_points), np.zeros(num_red_points)), axis=0)
    elif num_green_points > 0:
        input_points = np.array(greenPoints)
        labels = np.ones(num_green_points)
    elif num_red_points > 0:
        input_points = np.array(redPoints)
        labels = np.zeros(num_red_points)
    else:
        input_points = np.empty((0, 2))
        labels = np.empty((0,))
    print("point_coords shape:", input_points.shape if input_points is not None else "None")
    print("point_labels shape:", labels.shape if labels is not None else "None")
    print("Raw boxes:", boxes)
    input_boxes = np.array(boxes) if len(boxes) > 0 else None
    print("Input points shape:", np.array(input_points).shape)
    print("Boxes shape:", np.array(input_boxes).shape)

    # Calcular máscaras con puntuacion de confianza
    masks, scores, _ = predictor.predict(
        point_coords=input_points if len(input_points) > 0 else None,
        point_labels=labels,
        box= input_boxes,
        multimask_output=False,
    )

    result = []

    # Scar PNGs de las mascaras (para luego utilizarlas en combinacion con la imagen original
    # para crear stickers)
    for i, (mask, score) in enumerate(zip(masks, scores)):
        # Ensure mask is 2D
        if mask.ndim == 3:
            mask = mask.squeeze(0)
        # Crear imagen a partir de la mascara
        image_mask = Image.fromarray((mask * 255) # Valores 0-1 a 0-255
                                  .astype(np.uint8), # Convertir a uint8 (formato tipico de pixeles de imagenes)
                                  mode="L") # Modo "luminance" (para imágenes en blanco y negro)

        # Convertir a RGBA imagen y mascara para poder hacer el recorte
        final_img = crop(img.convert('RGBA'), image_mask.convert("RGBA"), i)

        final_img = final_img.resize((512, 512))

        # Guardar imagen
        image_mask_path = f"FinalSticker_{i}.png"
        
        png_buffer = BytesIO()
        final_img.save(png_buffer, format="PNG")
        final_img.save(image_mask_path, format="PNG")
        png_buffer.seek(0)
        gif_base64 = base64.b64encode(png_buffer.getvalue()).decode("utf-8")
        result.append(gif_base64)
    return result