from flask import Flask, jsonify, request
from flask_cors import CORS
from options.stereo import generate_stereo
from options.stickers import stickers
from options.nst import apply_nst
from options.upscaling import apply_upscaling
from options.bg_removing import bg_remove
import os
import base64

app = Flask(__name__)
CORS(app)

MAIN_IMAGE_NAME = 'mainImage'
NST_IMAGE_NAME = 'styleImage'

@app.route('/api/data')
def get_data():
    return jsonify({'message': 'Hello from Python backend!'})

@app.route('/api/<option>', methods=['POST'])
def api_route(option):
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data:
        return jsonify({'error': 'No image data provided'}), 400

    main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
    style_image_base64 = ""
    if NST_IMAGE_NAME in data:
        print("Style image:" , style_image_base64[:10])
        style_image_base64 = data[NST_IMAGE_NAME].split(",")[1]
    
    if option == "bg_remove":
        result = bg_remove(main_image_base64)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    elif option == "nst":
        result = apply_nst(main_image_base64, style_image_base64)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    elif option == "ups":
        result = apply_upscaling(main_image_base64)
    elif option == "stickers":
        result = stickers(main_image_base64, data['boxes'], data['greenPoints'], data['redPoints'])
        return jsonify({'base64': 'done'})
    elif option == "stereoscopy":
        result = generate_stereo(main_image_base64)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    else:
        return jsonify({'error': 'Invalid option'}), 400

def main(option):
    images = load_images_from_folder('images')
    if (option == "nst"):
        apply_nst(images["Hedgehog.jpg"], images["Kandinsky.jpg"])
    elif (option == "ups"):
        apply_upscaling(images["hand.jpg"])
    elif (option == "bg_remove"):
        bg_remove(images["Hedgehog.jpg"])
    elif (option == "stickers"):
        stickers(images["Hedgehog.jpg"])
    elif (option == "stereoscopy"):
        generate_stereo(images["Hedgehog.jpg"])


def load_images_from_folder(folder):
    images = {}
    for filename in os.listdir(folder):
        if filename.endswith((".jpg", ".png")):
            images[filename] = base64.b64encode(open(os.path.join(folder, filename), "rb").read()).decode('utf-8')
    return images

if __name__ == '__main__':
    app.run(debug=True, port=5000)
    # main("stereoscopy")