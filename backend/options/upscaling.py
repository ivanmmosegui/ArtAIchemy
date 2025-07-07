import numpy as np
import base64
import cv2
from PIL import Image
from io import BytesIO
import os


class ImageUpscaler:
    def __init__(self):
        """
        Inicializar el ImageUpscaler.
        """

        print("Inicializando modelos de ImageUpscaler...")
        self.load_models()
        print("Modelos de ImageUpscaler inicializados")
        
    def load_models(self):
        """
        Carga modelos de ampliación una sola vez durante la inicialización
        """

        # Definir el directorio con modelos
        models_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), os.pardir, "misc"))
        
        # Cargar todos los modelos EDSR y ESPCN para diferentes factores de escala
        self.models = {}
        for model_name in ["EDSR", "ESPCN"]:
            for scale in [2, 3, 4]:
                model_path = os.path.join(models_dir, f"{model_name}_x{scale}.pb")
                if os.path.exists(model_path):
                    model_key = f"{model_name}_x{scale}"
                    self.models[model_key] = cv2.dnn_superres.DnnSuperResImpl_create()
                    self.models[model_key].readModel(model_path)
                    self.models[model_key].setModel(model_name.lower(), scale)
                else:
                    print(f"Advertencia: Modelo {model_path} no encontrado")
    
    def upscale(self, image_base64, model_name="EDSR", scale=4):
        """
        Amumentar la resolución de una imagen
        
        Args:
            image_base64: Imagen codificada en Base64
            model_name: Nombre del modelo a usar ("EDSR" o "ESPCN")
            scale: Factor de escala (2, 3, o 4)
            
        Returns:
            Imagen con resolución aumentada, codificada en Base64
        """

        # Decodificar cadena base64 a imagen
        img_data = base64.b64decode(image_base64)
        img = Image.open(BytesIO(img_data))
        
        # Convertir imagen PIL a formato OpenCV
        img_cv = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
        
        # Validar nombre del modelo y escala
        model_name = model_name.upper()
        if model_name not in ["EDSR", "ESPCN"]:
            model_name = "EDSR"  # Predeterminado a EDSR
        
        if scale not in [2, 3, 4]:
            scale = 4  # Predeterminado a escala 4
        
        model_key = f"{model_name}_x{scale}"
        if model_key not in self.models:
            # Usar modelo disponible si el solicitado no se encuentra
            model_key = list(self.models.keys())[0]
            print(f"Advertencia: Modelo {model_name}_x{scale} no encontrado, usando {model_key} en su lugar")
        
        # Procesar con modelo precargado
        result = self.models[model_key].upsample(img_cv)
        
        # Convertir de nuevo a imagen PIL y luego a base64
        result_img = Image.fromarray(cv2.cvtColor(result, cv2.COLOR_BGR2RGB))
        buffered = BytesIO()
        result_img.save(buffered, format="JPEG")
        
        # Devolver imagen codificada en base64
        return base64.b64encode(buffered.getvalue()).decode('utf-8')
