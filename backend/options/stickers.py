import logging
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
import sam2
from sam2.build_sam import build_sam2
from sam2.sam2_image_predictor import SAM2ImagePredictor

from stickers_utils.cropper import crop

logger = logging.getLogger(__name__)

class StickerGenerator:
    def __init__(self):
        logger.info("Creando StickerGenerator...")
        matplotlib.use('Agg')
        self.set_refdir()  # Definir REFDIR (solo para localhost)

        os.chdir(os.path.dirname(os.path.abspath(__file__)))
        
        # Set device for model
        self.device = self.set_device()
        
        # Load model only once during initialization
        self.load_model()
        logger.info("StickerGenerator listo")
        
    def set_device(self):
        """
            Seleccionar dispositivo para ejecutar el modelo
        """
        # Si hay GPU, usarla. Si no, MPS y CPU como último recurso
        if torch.cuda.is_available():
            device = torch.device("cuda")
            logger.info("Using CUDA device")
            # CUDA-specific config here
            torch.autocast("cuda", dtype=torch.bfloat16).__enter__()
            if torch.cuda.get_device_properties(0).major >= 8:
                torch.backends.cuda.matmul.allow_tf32 = True
                torch.backends.cudnn.allow_tf32 = True
        elif hasattr(torch.backends, "mps") and torch.backends.mps.is_available():
            device = torch.device("mps")
            logger.info("Using MPS device")
        else:
            device = torch.device("cpu")
            logger.info("Using CPU device")
        return device

    # Dado que Sam 2 ha sido instalado con pip install, build_sam se encuentra en node modules,
    # por lo que los paths de los archivos de configuración y checkpoints serán definidos en 
    # base a un directorio de referencia (REFDIR). Esto es de momento para localhost
    def set_refdir(self):
        
        # Definir REFDIR (fuera del directorio de este archivo, en la raíz del backend)
        default_refdir = os.path.abspath(os.path.join(os.path.dirname(__file__), os.pardir))
        # Si REFDIR no está definido, definirlo
        current_refdir = os.getenv("REFDIR")
        if not current_refdir:
            os.environ["REFDIR"] = default_refdir
    
    def load_model(self):
        """
        Cargar SAM2 en inicialización
        """


        # Find checkpoint and config based on REFDIR
        refdir = os.getenv("REFDIR")
        current_dir = os.path.dirname(__file__)
        sam2_checkpoint = "checkpoints/sam2.1_hiera_l.pt"
        model_cfg = "configs/sam2.1_hiera_l.yaml"
        # Check if we're on Windows or WSL/Linux
        # if os.name == 'nt':  # Windows case
        #     # Use the copied config file from setup
        #     model_cfg = os.path.join(sam2_package_path, "configs", "sam2.1", "sam2.1_hiera_l.yaml")
        # else:  # WSL/Linux case
        #     # Use config name directly for Hydra to find in the package
        #     config_path = os.path.realpath(os.path.join(sam2.__file__), "..", "checkpoints", "sam2_config.yaml")
        #     model_cfg = config_path
        
        logger.info(f"Operating system: {os.name}")
        logger.info(f"Using config: {model_cfg}")
        logger.info(f"Using checkpoint: {sam2_checkpoint}")
        # Construir modelo
        # self.sam2_model = build_sam2(model_cfg, sam2_checkpoint, device=self.device)
        self.predictor = SAM2ImagePredictor.from_pretrained("facebook/sam2-hiera-large",  device="cpu" if os.name != 'nt' else self.device)  # Será inicializado con cada imagen

    def generate_stickers(self, imageBase64, boxes, greenPoints, redPoints):
        
        # Convert base64 to Image
        binary_data = base64.b64decode(imageBase64)
        img = Image.open(BytesIO(binary_data)).convert("RGB")

        # Crear predictor con la imagen 
        # self.predictor = SAM2ImagePredictor(self.sam2_model)
        self.predictor.set_image(img)
        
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
        print("Boxes shape:", np.array(input_boxes).shape if input_boxes is not None else "None")

        # Calcular mascaras con puntuacion de confianza
        masks, scores, _ = self.predictor.predict(
            point_coords=input_points if len(input_points) > 0 else None,
            point_labels=labels,
            box=input_boxes,
            multimask_output= False,
        )

        result = []

        # Sacar PNGs de las mascaras (para luego utilizarlas en combinacion con la imagen original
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