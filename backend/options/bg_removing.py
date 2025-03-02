import base64
from rembg import remove
from PIL import Image
from io import BytesIO

def bg_remove(image):
    image_data = base64.b64decode(image)
    image = Image.open(BytesIO(image_data)).convert("RGB")

    # Remove background
    output_image = remove(image)

    # Save the result
    output_image.show()