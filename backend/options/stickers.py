import logging
import torch
import numpy as np
from PIL import Image
import base64
from io import BytesIO
import os
import matplotlib
from sam2.sam2_image_predictor import SAM2ImagePredictor

from stickers_utils.cropper import crop

logger = logging.getLogger(__name__)

class StickerGenerator:
    """
    Clase para generar stickers automáticamente usando SAM2.
    """

    def __init__(self):
        """
        Inicializar el StickerGenerator.
        """

        logger.info("Creando StickerGenerator...")
        matplotlib.use('Agg')
        self.set_refdir()  # Definir REFDIR (solo para localhost)

        os.chdir(os.path.dirname(os.path.abspath(__file__)))
        
        # Configurar dispositivo para el modelo
        self.device = self.set_device()
        
        # Cargar modelo una sola vez durante la inicialización
        self.load_model()
        logger.info("StickerGenerator listo")
    
    def set_device(self):
        """
        Seleccionar dispositivo para ejecutar el modelo.
        """

        # Si hay GPU, usarla. Si no, MPS y CPU como último recurso
        if torch.cuda.is_available():
            device = torch.device("cuda")
            logger.info("Usando CUDA")
            # CUDA-specific config here
            torch.autocast("cuda", dtype=torch.bfloat16).__enter__()
            if torch.cuda.get_device_properties(0).major >= 8:
                torch.backends.cuda.matmul.allow_tf32 = True
                torch.backends.cudnn.allow_tf32 = True
        elif hasattr(torch.backends, "mps") and torch.backends.mps.is_available():
            device = torch.device("mps")
            logger.info("Usando MPS")
        else:
            device = torch.device("cpu")
            logger.info("Usando dispositivo CPU")
        return device    
    
    # Dado que SAM2 ha sido instalado con pip install, build_sam se encuentra en node modules,
    # por lo que los paths de los archivos de configuración y checkpoints serán definidos en 
    # base a un directorio de referencia (REFDIR). Esto es de momento para localhost
    def set_refdir(self):
        """
        Configurar directorio de referencia para archivos del modelo.
        """

        # Definir REFDIR (fuera del directorio de este archivo, en la raíz del backend)
        default_refdir = os.path.abspath(os.path.join(os.path.dirname(__file__), os.pardir))
        # Si REFDIR no está definido, definirlo
        current_refdir = os.getenv("REFDIR")
        if not current_refdir:
            os.environ["REFDIR"] = default_refdir

    def load_model(self):
        """
        Cargar SAM2 en inicialización.
        """

        # Encontrar checkpoint y config basado en REFDIR
        refdir = os.getenv("REFDIR")
        current_dir = os.path.dirname(__file__)
        sam2_checkpoint = "checkpoints/sam2.1_hiera_l.pt"
        model_cfg = "configs/sam2.1_hiera_l.yaml"
        
        logger.info(f"Sistema operativo: {os.name}")
        logger.info(f"Usando config: {model_cfg}")
        logger.info(f"Usando checkpoint: {sam2_checkpoint}")
        # Construir modelo
        self.predictor = SAM2ImagePredictor.from_pretrained("facebook/sam2-hiera-large",  device="cpu" if os.name != 'nt' else self.device)

    def generate_stickers(self, imageBase64, boxes, greenPoints, redPoints):
        """
        Generar stickers a partir de una imagen y puntos/cajas de entrada.
        
        Args:
            imageBase64 (str): Imagen codificada en base64
            boxes (list): Lista de cajas delimitadoras [x1,y1,x2,y2]
            greenPoints (list): Puntos positivos [[x,y]]
            redPoints (list): Puntos negativos o de fondo [[x,y]]
            
        Returns:
            list: Lista de stickers codificados en base64
        """
        
        # Convertir base64 a imagen
        binary_data = base64.b64decode(imageBase64)
        img = Image.open(BytesIO(binary_data)).convert("RGB")

        # Crear predictor con la imagen 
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
        print("Forma de point_coords:", input_points.shape if input_points is not None else "None")
        print("Forma de point_labels:", labels.shape if labels is not None else "None")
        print("Cajas:", boxes)
        input_boxes = np.array(boxes) if len(boxes) > 0 else None
        print("Forma de puntos de entrada:", np.array(input_points).shape)
        print("Forma de cajas:", np.array(input_boxes).shape if input_boxes is not None else "None")

        # Calcular máscaras con puntuación de confianza
        masks, scores, _ = self.predictor.predict(
            point_coords=input_points if len(input_points) > 0 else None,
            point_labels=labels,
            box=input_boxes,
            multimask_output= False,
        )

        result = []        
        
        # Extraer PNGs de las máscaras (para luego utilizarlas en combinación con la imagen original
        # para crear stickers)
        for i, (mask, score) in enumerate(zip(masks, scores)):
            # Asegurar que la máscara sea 2D
            if mask.ndim == 3:
                mask = mask.squeeze(0)
            # Crear imagen a partir de la máscara
            image_mask = Image.fromarray((mask * 255) # Valores 0-1 a 0-255
                                  .astype(np.uint8), # Convertir a uint8 (formato típico de píxeles de imágenes)
                                  mode="L") # Modo "luminance" (para imágenes en blanco y negro)

            # Convertir a RGBA imagen y máscara para poder hacer el recorte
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