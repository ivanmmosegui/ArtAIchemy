import torch
from diffusers.utils import load_image
from diffusers import FluxControlNetModel
from diffusers.pipelines import FluxControlNetPipeline
import base64
from io import BytesIO
from PIL import Image, ImageEnhance
import numpy as np
import cv2
import matplotlib.pyplot as plt


def apply_upscaling(image, upscaling_factor=4):
    print("HOOOOOOOOOOLA")
    # Decode base64 image
    image_data = base64.b64decode(image)
    image = Image.open(BytesIO(image_data)).convert("RGB")

    # # Convert the image to a numpy array
    image_np = np.array(image)

    sr = cv2.dnn_superres.DnnSuperResImpl_create()
 
    sr.readModel("misc/EDSR_x4.pb")  # Download model from OpenCV repo
    sr.setModel("edsr", upscaling_factor)  # Use EDSR with 2x scaling
    
    result = sr.upsample(image_np)
    plt.subplot(1, 2, 1)
    plt.imshow(image_np)
    plt.title('Original Image')
    plt.subplot(1, 2, 2)
    plt.imshow(result)
    plt.title('Third Image')
    plt.show()
