from flask import Flask, jsonify
from flask_cors import CORS
from options.nst import apply_nst
from options.upscaling import apply_upscaling
from options.bg_removing import bg_remove
import os
import base64

app = Flask(__name__)
CORS(app)

@app.route('/api/data')
def get_data():
    return jsonify({'message': 'Hello from Python backend!'})

def main(option):
    images = load_images_from_folder('images')
    if (option == "nst"):
        apply_nst(images["Hedgehog.jpg"], images["Kandinsky.jpg"])
    elif (option == "ups"):
        apply_upscaling(images["hand.jpg"])
    elif (option == "bg_remove"):
        bg_remove(images["Hedgehog.jpg"])


def load_images_from_folder(folder):
    images = {}
    for filename in os.listdir(folder):
        if filename.endswith((".jpg", ".png")):
            images[filename] = base64.b64encode(open(os.path.join(folder, filename), "rb").read()).decode('utf-8')
    return images

if __name__ == '__main__':
    # app.run(debug=True, port=5000)
    main("bg_remove")