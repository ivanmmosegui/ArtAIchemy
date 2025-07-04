from flask import jsonify, request
import logging
import models

logger = logging.getLogger(__name__)

# Constants for API request data field names
MAIN_IMAGE_NAME = 'mainImage'
NST_IMAGE_NAME = 'styleImage'
STEREOSCOPY_IMAGE_NAME = 'pairImage'
PORTRAIT_ANIMATION_VIDEO = 'animationVideo'

def register_routes(app):
    """Register all routes with the Flask app"""
    
    # Import configuration from app
    from app import TESTING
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
        return jsonify({
            'status': 'healthy',
            'message': 'Service is running',
            'models_loaded': models.are_models_loaded(),
            'testing_mode': TESTING
        }), 200

    @app.route('/api/data')
    def get_data():
        return jsonify({'message': 'Hello from Python backend!'})

    @app.route('/api/bg_remove', methods=['POST', 'OPTIONS'])
    def api_bg_remove():
        model = models.get_bg_remove()
        data = request.get_json()
        if not data or MAIN_IMAGE_NAME not in data:
            return jsonify({'error': 'No image data provided'}), 400

        try:
            main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
            result = model(main_image_base64)
            return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
        except Exception as e:
            logger.error(f"Error in background removal: {str(e)}")
            return jsonify({'error': f'Background removal failed: {str(e)}'}), 500
    
    @app.route('/api/nst', methods=['POST', 'OPTIONS'])
    def api_nst():
        model = models.get_style_transfer()
        data = request.get_json()
        if not data or MAIN_IMAGE_NAME not in data or NST_IMAGE_NAME not in data:
            return jsonify({'error': 'No image data provided'}), 400

        try:
            main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
            style_image_base64 = data[NST_IMAGE_NAME].split(",")[1]
            result = model.apply_style(main_image_base64, style_image_base64)
            return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
        except Exception as e:
            logger.error(f"Error in neural style transfer: {str(e)}")
            return jsonify({'error': f'Style transfer failed: {str(e)}'}), 500
        
    @app.route('/api/stickers', methods=['POST', 'OPTIONS'])
    def api_stickers():
        model = models.get_sticker_generator()
        print(f"Route using model type: {type(model)}")
        print(f"Model module: {type(model).__module__}")
        data = request.get_json()
        if not data or MAIN_IMAGE_NAME not in data or 'boxes' not in data or 'greenPoints' not in data or 'redPoints' not in data:
            return jsonify({'error': 'Invalid data provided'}), 400

        try:
            main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
            result = model.generate_stickers(main_image_base64, data['boxes'], data['greenPoints'], data['redPoints'])
            return jsonify({'base64List': list(map(lambda x: "data:image/png;base64" + "," + x, result))})
        except Exception as e:
            logger.error(f"Error in sticker generation: {str(e)}")
            return jsonify({'error': f'Sticker generation failed: {str(e)}'}), 500
        
    @app.route('/api/stereoscopy', methods=['POST', 'OPTIONS'])
    def api_stereoscopy():
        model = models.get_stereo_generator()
        data = request.get_json()
        if not data or MAIN_IMAGE_NAME not in data or STEREOSCOPY_IMAGE_NAME not in data:
            return jsonify({'error': 'No image data provided'}), 400

        try:
            main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
            pair_image_base64 = data[STEREOSCOPY_IMAGE_NAME].split(",")[1]
            settings = {key: value for key, value in data.items() if key != MAIN_IMAGE_NAME and key != STEREOSCOPY_IMAGE_NAME}

            result = model.generate_stereo(main_image_base64, pair_image_base64, settings)
            prefix = "data:image/gif;base64" if settings.get("fileType") == "wiggle-gif" else data[MAIN_IMAGE_NAME].split(",")[0]
            return jsonify({'base64': prefix + "," + result})
        except Exception as e:
            logger.error(f"Error in stereoscopy generation: {str(e)}")
            return jsonify({'error': f'Stereoscopy generation failed: {str(e)}'}), 500
        
    @app.route('/api/portrait_animation', methods=['POST', 'OPTIONS'])
    def api_portrait_animation():
        model = models.get_portrait_animator()
        data = request.get_json()
        if not data or MAIN_IMAGE_NAME not in data or PORTRAIT_ANIMATION_VIDEO not in data:
            return jsonify({'error': 'No image or video data provided'}), 400

        try:
            main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
            animation_video_base64 = data[PORTRAIT_ANIMATION_VIDEO].split(",")[1]

            result = model.animate(main_image_base64, animation_video_base64)
            if not result:
                return jsonify({'error': 'Failed to generate animated portrait'}), 500
                
            return jsonify({'base64': data[PORTRAIT_ANIMATION_VIDEO].split(",")[0] + "," + result})
        except Exception as e:
            logger.error(f"Error in portrait animation: {str(e)}")
            return jsonify({'error': f'Portrait animation failed: {str(e)}'}), 500
        
    @app.route('/api/set_bg_color', methods=['POST', 'OPTIONS'])
    def api_set_bg_color():
        bg_editor = models.get_bg_editor()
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
