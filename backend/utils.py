import os
import base64

def load_images_from_folder(folder):
    """Utility function to load test images"""
    images = {}
    for filename in os.listdir(folder):
        if filename.endswith((".jpg", ".png")):
            with open(os.path.join(folder, filename), "rb") as f:
                images[filename] = base64.b64encode(f.read()).decode('utf-8')
    return images

def test_models(option, *args):
    """Legacy test function - now uses convenience functions from models module"""
    from models import (get_style_transfer, get_sticker_generator, 
                        get_stereo_generator, get_bg_remove)
    
    images = load_images_from_folder('images')
    
    if option == "nst":
        model = get_style_transfer()
        model.apply_style(images["Hedgehog.jpg"], images["Kandinsky.jpg"])
    elif option == "ups":
        pass  # upscaler.upscale(images["hand.jpg"])
    elif option == "bg_remove":
        model = get_bg_remove()
        if model:
            model(images["Hedgehog.jpg"])
    elif option == "stickers":
        model = get_sticker_generator()
        model.generate_stickers(images["Hedgehog.jpg"], [], [], [])
    elif option == "stereoscopy":
        model = get_stereo_generator()
        model.generate_stereo(images["Hedgehog.jpg"], images["Hedgehog.jpg"], {})
