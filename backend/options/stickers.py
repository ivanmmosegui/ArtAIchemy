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

from sam2_utils import show_points, show_mask, show_box, show_masks

from sam2.build_sam import build_sam2
from sam2.sam2_image_predictor import SAM2ImagePredictor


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
    print("hi")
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

    if num_green_points > 0 and num_red_points > 0:
        input_points = np.concatenate((greenPoints, redPoints), axis=0)
        labels = np.concatenate((np.ones(num_green_points), np.zeros(num_red_points)), axis=0)
    elif num_green_points > 0:
        input_points = greenPoints
        labels = np.ones(num_green_points)
    elif num_red_points > 0:
        input_points = redPoints
        labels = np.zeros(num_red_points)
    else:
        input_points = np.empty((0, 2))
        labels = np.empty((0,))

    # Calcular máscaras con puntuacion de confianza
    masks, scores, _ = predictor.predict(
        point_coords=input_points if len(input_points) > 0 else None,
        point_labels=labels,
        box=boxes if len(boxes) > 0 else None,
        multimask_output=False,
    )
    input_boxes = np.array(boxes)
    print("hi")

    # Scar PNGs de las mascaras (para luego utilizarlas en combinacion con la imagen original
    # para crear stickers)
    # for i, (mask, score) in enumerate(zip(masks, scores)):
    #     # Crear imagen a partir de la mascara
    #     sticker = Image.fromarray((mask * 255).astype(np.uint8), mode="L")
    #     sticker = sticker.convert("RGBA")
        
    #     # Guardar imagen
    #     sticker_path = f"sticker_{i}.png"
    #     sticker.save(sticker_path, format="PNG")

    #     print(f"Sticker {i} - {score}")
    plt.figure(figsize=(10, 10))
    plt.imshow(img)
    # show_masks(img, masks, scores, input_points, input_boxes, labels, borders=True)
    for mask in masks:
        show_mask(mask, plt.gca(), random_color=True)
    show_points(input_points, labels, plt.gca())
    for box in input_boxes:
        show_box(box, plt.gca())
    plt.axis('off')
    # plt.show()

    img_buf = BytesIO()
    plt.savefig(img_buf, format='PNG', bbox_inches='tight', pad_inches=0)
    plt.close()
    img_buf.seek(0)
    with open("output_image.png", "wb") as f:
        f.write(img_buf.getvalue())
    return send_file(img_buf, mimetype='image/png')
