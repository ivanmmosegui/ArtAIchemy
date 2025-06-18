# import base64
# from rembg import remove
# from PIL import Image
# from io import BytesIO

# def bg_remove(image):
#     image_data = base64.b64decode(image)
#     image = Image.open(BytesIO(image_data)).convert("RGB")

#     output_image = remove(image)

#     buffered = BytesIO()
#     output_image.save(buffered, format="PNG")
#     output_image_base64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

#     return output_image_base64