from flask import Flask, jsonify, request
from flask_cors import CORS
from options.stereo import generate_stereo
from options.stickers import stickers
from options.nst import apply_nst
from options.upscaling import apply_upscaling
from options.bg_removing import bg_remove
from options.portrait_animation import portrait_animation
import os
import base64

app = Flask(__name__)
CORS(app)

MAIN_IMAGE_NAME = 'mainImage'
NST_IMAGE_NAME = 'styleImage'
STEREOSCOPY_IMAGE_NAME = 'pairImage'
PORTRAIT_ANIMATION_VIDEO = 'animationVideo'

@app.route('/api/data')
def get_data():
    return jsonify({'message': 'Hello from Python backend!'})

@app.route('/api/bg_remove', methods=['POST'])
def api_bg_remove():
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data:
        return jsonify({'error': 'No image data provided'}), 400

    main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
    result = bg_remove(main_image_base64)
    return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})


@app.route('/api/nst', methods=['POST'])
def api_nst():
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or NST_IMAGE_NAME not in data:
        return jsonify({'error': 'No image data provided'}), 400

    main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
    style_image_base64 = data[NST_IMAGE_NAME].split(",")[1]
    result = apply_nst(main_image_base64, style_image_base64)
    return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})


@app.route('/api/ups', methods=['POST'])
def api_upscaling():
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data:
        return jsonify({'error': 'No image data provided'}), 400

    main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
    result = apply_upscaling(main_image_base64)
    return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})


@app.route('/api/stickers', methods=['POST'])
def api_stickers():
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or 'boxes' not in data or 'greenPoints' not in data or 'redPoints' not in data:
        return jsonify({'error': 'Invalid data provided'}), 400

    main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
    result = stickers(main_image_base64, data['boxes'], data['greenPoints'], data['redPoints'])
    return jsonify({'base64List': list(map(lambda x: "data:image/png;base64" + "," + x, result))})

@app.route('/api/stereoscopy', methods=['POST'])
def api_stereoscopy():
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or STEREOSCOPY_IMAGE_NAME not in data:
        return jsonify({'error': 'No image data provided'}), 400

    main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
    pair_image_base64 = data[STEREOSCOPY_IMAGE_NAME].split(",")[1]
    settings = {key: value for key, value in data.items() if key != MAIN_IMAGE_NAME}

    result = generate_stereo(main_image_base64, pair_image_base64, settings)
    prefix = "data:image/gif;base64" if settings.get("fileType") == "wiggle-gif" else data[MAIN_IMAGE_NAME].split(",")[0]
    return jsonify({'base64': prefix + "," + result})

@app.route('/api/portrait_animation', methods=['POST'])
def api_portrait_animation():
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or PORTRAIT_ANIMATION_VIDEO not in data:
        return jsonify({'error': 'No image or video data provided'}), 400

    main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
    animation_video_base64 = data[PORTRAIT_ANIMATION_VIDEO].split(",")[1]

    result = portrait_animation(main_image_base64, animation_video_base64)
    if not result:
        return jsonify({'error': 'Failed to generate animated portrait'}), 500
        
    return jsonify({'base64': data[PORTRAIT_ANIMATION_VIDEO].split(",")[0] + "," + result})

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