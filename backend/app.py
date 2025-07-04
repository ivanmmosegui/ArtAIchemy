from flask import Flask, jsonify, request
from flask_cors import CORS
import os
import base64
import logging
import threading

# Constants - defined at module level so they can be imported directly
MAIN_IMAGE_NAME = 'mainImage'
NST_IMAGE_NAME = 'styleImage'
STEREOSCOPY_IMAGE_NAME = 'pairImage'
PORTRAIT_ANIMATION_VIDEO = 'animationVideo'

# Logger básico
logging.basicConfig(level=logging.INFO, 
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Check if we're in testing mode via environment variable
TESTING = os.environ.get('TESTING', 'False').lower() == 'true'

# Create Flask app
app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True, allow_headers=["Content-Type"])

# Conditional imports based on testing mode
if not TESTING:    # Initialize as None first
    stereo_generator = None
    sticker_generator = None
    style_transfer = None
    upscaler = None
    portrait_animator = None
    bg_editor = None
    image_filter = None
    def load_models_async():
        global stereo_generator, sticker_generator, style_transfer, portrait_animator, bg_editor, upscaler, image_filter
        from options.stereo import StereoscopyGenerator
        from options.stickers import StickerGenerator
        from options.nst import StyleTransfer
        from options.upscaling import ImageUpscaler
        from options.bg_editor import BackgroundEditor
        from options.portrait_animation import PortraitAnimator
        from options.filters import ImageFilterProcessor
        try:
            stereo_generator = StereoscopyGenerator()
            sticker_generator = StickerGenerator()
            style_transfer = StyleTransfer()
            upscaler = ImageUpscaler()  # Enable upscaler
            portrait_animator = PortraitAnimator()
            bg_editor = BackgroundEditor()
            image_filter = ImageFilterProcessor()
            logger.info("All models initialized successfully (async)")
        except Exception as e:
            logger.error(f"Error initializing models asynchronously: {str(e)}")

    # Start model loading in a background thread
    #threading.Thread(target=load_models_async, daemon=True).start()
else:
    # Mock implementation for testing with real dummy asset files
    logger.info("Running in test mode with mock implementations using dummy asset files")
    
    def _load_dummy_asset_base64(filename):
        """Load a dummy asset file as base64"""
        asset_path = os.path.join(os.path.dirname(__file__), 'tests', 'assets', filename)
        try:
            with open(asset_path, 'rb') as f:
                return base64.b64encode(f.read()).decode('utf-8')
        except FileNotFoundError:
            logger.warning(f"Dummy asset {filename} not found, returning mock data")
            return "mock_base64_data"
    
    def remove(image_data):
        """Mock background removal function using dummy PNG"""
        return _load_dummy_asset_base64('test_anaglyph.png')
    
    def load_models_async():
        pass
    
    class StereoscopyGenerator:
        def generate_stereo(self, *args, **kwargs):
            """Mock stereoscopy generation using appropriate dummy asset"""
            settings = args[2] if len(args) > 2 else kwargs.get('settings', {})
            file_type = settings.get('fileType', 'side-by-side')
            
            if file_type == 'wiggle-gif':
                return _load_dummy_asset_base64('test_wiggly.gif')
            elif file_type == 'anaglyph':
                return _load_dummy_asset_base64('test_anaglyph.png')
            else:
                return _load_dummy_asset_base64('test_sidebyside.jpg')
    
    class StickerGenerator:
        def generate_stickers(self, *args, **kwargs):
            """Mock sticker generation using dummy sticker assets"""
            return [
                _load_dummy_asset_base64('test_sticker_1.png'),
                _load_dummy_asset_base64('test_sticker_2.png')
            ]
    
    class StyleTransfer:
        def apply_style(self, *args, **kwargs):
            """Mock style transfer using dummy NST result"""
            return _load_dummy_asset_base64('test_nst.jpg')
    
    class ImageUpscaler:
        def upscale(self, *args, **kwargs):
            """Mock image upscaling using dummy upscaled result"""
            return _load_dummy_asset_base64('test_anaglyph.png')
    class PortraitAnimator:
        def animate(self, *args, **kwargs):
            """Mock portrait animation using dummy video"""
            return _load_dummy_asset_base64('test_portrait.mp4')
    class BackgroundEditor:
        def remove_background(self, *args, **kwargs):
            """Mock background removal using dummy PNG"""
            return _load_dummy_asset_base64('test_anaglyph.png')
        
        def set_background_color(self, *args, **kwargs):
            """Mock background color change using dummy result"""
            return _load_dummy_asset_base64('test_anaglyph.png')
    
    class ImageFilterProcessor:
        def apply_filter(self, *args, **kwargs):
            """Mock image filter using dummy result"""
            return _load_dummy_asset_base64('test_anaglyph.png')      # Initialize the mock objects
    stereo_generator = StereoscopyGenerator()
    sticker_generator = StickerGenerator()
    style_transfer = StyleTransfer()
    upscaler = ImageUpscaler()  # Enable upscaler
    portrait_animator = PortraitAnimator()
    bg_editor = BackgroundEditor()
    image_filter = ImageFilterProcessor()

# Route definitions
@app.route('/')
def health_check():
    """Health check endpoint for Playwright server readiness detection"""
    return jsonify({
        'status': 'healthy',
        'message': 'ArtAlchemy Backend is running',
        'testing_mode': TESTING
    })
    
@app.route('/health')
def health():
    """Dedicated health check endpoint for Render monitoring"""
    models_ready = True
    if not TESTING:
        models_ready = all([
            stereo_generator is not None,
            sticker_generator is not None,
            style_transfer is not None,
            upscaler is not None,
            portrait_animator is not None,
            bg_editor is not None
        ])
    return jsonify({
        'status': 'healthy',
        'message': 'Service is running',
        'testing_mode': TESTING,
        'models_ready': models_ready
    }), 200

@app.route('/api/data')
def get_data():
    return jsonify({'message': 'Hello from Python backend!'})

@app.route('/api/bg_remove', methods=['POST', 'OPTIONS'])
def api_bg_remove():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and bg_editor is None:
        return jsonify({'error': 'Model is still loading, please try again later.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data:
        return jsonify({'error': 'No image data provided'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        result = bg_editor.remove_background(main_image_base64)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error in background removal: {str(e)}")
        return jsonify({'error': f'Background removal failed: {str(e)}'}), 500

@app.route('/api/set_bg_color', methods=['POST', 'OPTIONS'])
def api_set_bg_color():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and bg_editor is None:
        return jsonify({'error': 'Model is still loading, please try again later.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or 'color' not in data:
        return jsonify({'error': 'No image or color data provided'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        color = data['color']
        result = bg_editor.set_background_color(main_image_base64, color)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error in set background color: {str(e)}")
        return jsonify({'error': f'Set background color failed: {str(e)}'}), 500

@app.route('/api/nst', methods=['POST', 'OPTIONS'])
def api_nst():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and style_transfer is None:
        return jsonify({'error': 'Model is still loading, please try again later.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or NST_IMAGE_NAME not in data:
        return jsonify({'error': 'No image data provided'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        style_image_base64 = data[NST_IMAGE_NAME].split(",")[1]
        result = style_transfer.apply_style(main_image_base64, style_image_base64)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error in neural style transfer: {str(e)}")
        return jsonify({'error': f'Style transfer failed: {str(e)}'}), 500
            
@app.route('/api/ups', methods=['POST', 'OPTIONS'])
def api_upscaling():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and upscaler is None:
        return jsonify({'error': 'Model is still loading, please try again later.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data:
        return jsonify({'error': 'No image data provided'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        scale = data.get('scale', 4)  # Default to 4x if not provided
        result = upscaler.upscale(main_image_base64, scale=scale)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error in image upscaling: {str(e)}")
        return jsonify({'error': f'Image upscaling failed: {str(e)}'}), 500

@app.route('/api/stickers', methods=['POST', 'OPTIONS'])
def api_stickers():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and sticker_generator is None:
        return jsonify({'error': 'Model is still loading, please try again later.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or 'boxes' not in data or 'greenPoints' not in data or 'redPoints' not in data:
        return jsonify({'error': 'Invalid data provided'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        result = sticker_generator.generate_stickers(main_image_base64, data['boxes'], data['greenPoints'], data['redPoints'])
        return jsonify({'base64List': list(map(lambda x: "data:image/png;base64" + "," + x, result))})
    except Exception as e:
        logger.error(f"Error in sticker generation: {str(e)}")
        return jsonify({'error': f'Sticker generation failed: {str(e)}'}), 500

@app.route('/api/stereoscopy', methods=['POST', 'OPTIONS'])
def api_stereoscopy():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and stereo_generator is None:
        return jsonify({'error': 'Model is still loading, please try again later.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or STEREOSCOPY_IMAGE_NAME not in data:
        return jsonify({'error': 'No image data provided'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        pair_image_base64 = data[STEREOSCOPY_IMAGE_NAME].split(",")[1]
        settings = {key: value for key, value in data.items() if key != MAIN_IMAGE_NAME and key != STEREOSCOPY_IMAGE_NAME}

        result = stereo_generator.generate_stereo(main_image_base64, pair_image_base64, settings)
        prefix = "data:image/gif;base64" if settings.get("fileType") == "wiggle-gif" else data[MAIN_IMAGE_NAME].split(",")[0]
        return jsonify({'base64': prefix + "," + result})
    except Exception as e:
        logger.error(f"Error in stereoscopy generation: {str(e)}")
        return jsonify({'error': f'Stereoscopy generation failed: {str(e)}'}), 500

@app.route('/api/portrait_animation', methods=['POST', 'OPTIONS'])
def api_portrait_animation():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and portrait_animator is None:
        return jsonify({'error': 'Model is still loading, please try again later.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or PORTRAIT_ANIMATION_VIDEO not in data:
        return jsonify({'error': 'No image or video data provided'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        animation_video_base64 = data[PORTRAIT_ANIMATION_VIDEO].split(",")[1]

        result = portrait_animator.animate(main_image_base64, animation_video_base64)
        if not result:
            return jsonify({'error': 'Failed to generate animated portrait'}), 500
            
        return jsonify({'base64': data[PORTRAIT_ANIMATION_VIDEO].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error in portrait animation: {str(e)}")
        return jsonify({'error': f'Portrait animation failed: {str(e)}'}), 500

@app.route('/api/filter', methods=['POST', 'OPTIONS'])
def api_filter():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and image_filter is None:
        return jsonify({'error': 'Filter service is still loading, please try again later.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or 'filterType' not in data:
        return jsonify({'error': 'No image data or filter type provided'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        filter_type = data['filterType']
        value = data.get('value', None)  # Optional value for filters like brightness

        result = image_filter.apply_filter(main_image_base64, filter_type, value)
        if not result:
            return jsonify({'error': 'Failed to apply filter'}), 500
            
        # Return with same prefix as input
        prefix = data[MAIN_IMAGE_NAME].split(",")[0]
        return jsonify({'base64': prefix + "," + result})
    except Exception as e:
        logger.error(f"Error in filter application: {str(e)}")
        return jsonify({'error': f'Filter application failed: {str(e)}'}), 500

def main(option):
    """Legacy test function"""
    images = load_images_from_folder('images')
    if (option == "nst"):
        style_transfer.apply_style(images["Hedgehog.jpg"], images["Kandinsky.jpg"])
    elif (option == "ups"):
        pass # upscaler.upscale(images["hand.jpg"])
    elif (option == "bg_remove"):
        remove(images["Hedgehog.jpg"])
    elif (option == "stickers"):
        sticker_generator.generate_stickers(images["Hedgehog.jpg"], [], [], [])
    elif (option == "stereoscopy"):
        stereo_generator.generate_stereo(images["Hedgehog.jpg"], images["Hedgehog.jpg"], {})


def load_images_from_folder(folder):
    """Utility function to load test images"""
    images = {}
    for filename in os.listdir(folder):
        if filename.endswith((".jpg", ".png")):
            images[filename] = base64.b64encode(open(os.path.join(folder, filename), "rb").read()).decode('utf-8')
    return images

if __name__ == '__main__':
    # Use PORT environment variable, default to 5000
    port = int(os.environ.get('PORT', 5000))
    if not TESTING:
        threading.Thread(target=load_models_async, daemon=True).start()
    app.run(debug=False, port=port)
    # Produccion
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)), debug=False)
    # Testing: 
    main("stereoscopy")