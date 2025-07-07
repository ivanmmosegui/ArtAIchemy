from flask import Flask, jsonify, request
from flask_cors import CORS
import os
import base64
import logging
import threading

# Constantes para los nombres de los parámetros de las peticiones que llegan desde el frontend
MAIN_IMAGE_NAME = 'mainImage'
NST_IMAGE_NAME = 'styleImage'
STEREOSCOPY_IMAGE_NAME = 'pairImage'
PORTRAIT_ANIMATION_VIDEO = 'animationVideo'

# Logger básico
logging.basicConfig(level=logging.INFO, 
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Comprobar valor de la variable de entorno TESTING
TESTING = os.environ.get('TESTING', 'False').lower() == 'true'

# Crear aplicación Flask
app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True, allow_headers=["Content-Type"])

# Si la variable de entorno TESTING es false, se importan los módulos reales. Si es true, los mocks para tests
if not TESTING:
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
            upscaler = ImageUpscaler()  # Habilitar upscaler
            portrait_animator = PortraitAnimator()
            bg_editor = BackgroundEditor()
            image_filter = ImageFilterProcessor()
            logger.info("Todos los modelos inicializados exitosamente (asíncrono)")
        except Exception as e:
            logger.error(f"Error inicializando modelos asincrónicamente: {str(e)}")
else:
    # Implementación mock para pruebas con archivos reales
    logger.info("Ejecutando en modo de prueba con implementaciones mock usando archivos de assets ficticios")
    
    def _load_dummy_asset_base64(filename):
        """Cargar un archivo de asset de prueba como base64"""
        asset_path = os.path.join(os.path.dirname(__file__), 'tests', 'assets', filename)
        try:
            with open(asset_path, 'rb') as f:
                return base64.b64encode(f.read()).decode('utf-8')
        except FileNotFoundError:
            logger.warning(f"Asset t de prueba {filename} no encontrado, devolviendo datos mock")
            return "mock_base64_data"
    
    def remove(image_data):
        """Función mock de eliminación de fondo usando PNG de prueba"""
        return _load_dummy_asset_base64('test_anaglyph.png')
    
    def load_models_async():
        pass
    class StereoscopyGenerator:
        def generate_stereo(self, *args, **kwargs):
            """Generación mock de estereoscopía usando asset de prueba apropiado"""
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
            """Generación mock de stickers usando assets de stickers de prueba"""
            return [
                _load_dummy_asset_base64('test_sticker_1.png'),
                _load_dummy_asset_base64('test_sticker_2.png')
            ]
    class StyleTransfer:
        def apply_style(self, *args, **kwargs):
            """Transferencia de estilo mock usando resultado NST de prueba"""
            return _load_dummy_asset_base64('test_nst.jpg')
        
    class PortraitAnimator:
        def animate(self, *args, **kwargs):
            """Animación de retrato mock usando video de prueba"""
            return _load_dummy_asset_base64('test_portrait.mp4')
    
    class ImageUpscaler:
        def upscale(self, *args, **kwargs):
            """Escalado de imagen mock usando resultado escalado de prueba"""
            return _load_dummy_asset_base64('test_anaglyph.png')
        
    class BackgroundEditor:
        def remove_background(self, *args, **kwargs):
            """Eliminación de fondo mock usando PNG de prueba"""
            return _load_dummy_asset_base64('test_anaglyph.png')
        
        def set_background_color(self, *args, **kwargs):
            """Cambio de color de fondo mock usando resultado de prueba"""
            return _load_dummy_asset_base64('test_anaglyph.png')
    
    class ImageFilterProcessor:
        def apply_filter(self, *args, **kwargs):
            """Filtro de imagen mock usando resultado de prueba"""
            return _load_dummy_asset_base64('test_anaglyph.png')
        
    stereo_generator = StereoscopyGenerator()
    sticker_generator = StickerGenerator()
    style_transfer = StyleTransfer()
    upscaler = ImageUpscaler()
    portrait_animator = PortraitAnimator()
    bg_editor = BackgroundEditor()
    image_filter = ImageFilterProcessor()

# Definición de los endpoints
@app.route('/')
def health_check():
    """Endpoint de verificación para detección de disponibilidad del servidor Playwright"""
    return jsonify({
        'status': 'healthy',
        'message': 'Backend de ArtAlchemy está ejecutándose',
        'testing_mode': TESTING
    })
    
@app.route('/health')
def health():
    """Endpoint dedicado para verificación de salud en Render (la plataforma comprueba esto antes de desplegar)"""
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
        'message': 'El servicio está ejecutándose',
        'testing_mode': TESTING,
        'models_ready': models_ready
    }), 200

@app.route('/api/data')
def get_data():
    return jsonify({'message': 'Hola desde el backend de Python!'})

@app.route('/api/bg_remove', methods=['POST', 'OPTIONS'])
def api_bg_remove():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and bg_editor is None:
        return jsonify({'error': 'El modelo aún se está cargando, por favor inténtelo de nuevo más tarde.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data:
        return jsonify({'error': 'No se proporcionaron datos de imagen'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        result = bg_editor.remove_background(main_image_base64)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error en eliminación de fondo: {str(e)}")
        return jsonify({'error': f'Eliminación de fondo falló: {str(e)}'}), 500

@app.route('/api/set_bg_color', methods=['POST', 'OPTIONS'])
def api_set_bg_color():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and bg_editor is None:
        return jsonify({'error': 'El modelo aún se está cargando, por favor inténtelo de nuevo más tarde.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or 'color' not in data:
        return jsonify({'error': 'No se proporcionaron datos de imagen o color'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        color = data['color']
        result = bg_editor.set_background_color(main_image_base64, color)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error en establecer color de fondo: {str(e)}")
        return jsonify({'error': f'Establecer color de fondo falló: {str(e)}'}), 500

@app.route('/api/nst', methods=['POST', 'OPTIONS'])
def api_nst():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and style_transfer is None:
        return jsonify({'error': 'El modelo aún se está cargando, por favor inténtelo de nuevo más tarde.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or NST_IMAGE_NAME not in data:
        return jsonify({'error': 'No se proporcionaron datos de imagen'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        style_image_base64 = data[NST_IMAGE_NAME].split(",")[1]
        result = style_transfer.apply_style(main_image_base64, style_image_base64)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error en transferencia de estilo neural: {str(e)}")
        return jsonify({'error': f'Transferencia de estilo falló: {str(e)}'}), 500
            
@app.route('/api/ups', methods=['POST', 'OPTIONS'])
def api_upscaling():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and upscaler is None:
        return jsonify({'error': 'El modelo aún se está cargando, por favor inténtelo de nuevo más tarde.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data:
        return jsonify({'error': 'No se proporcionaron datos de imagen'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        scale = data.get('scale', 4)  # Por defecto 4x si no se proporciona
        result = upscaler.upscale(main_image_base64, scale=scale)
        return jsonify({'base64': data[MAIN_IMAGE_NAME].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error en escalado de imagen: {str(e)}")
        return jsonify({'error': f'Escalado de imagen falló: {str(e)}'}), 500

@app.route('/api/stickers', methods=['POST', 'OPTIONS'])
def api_stickers():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and sticker_generator is None:
        return jsonify({'error': 'El modelo aún se está cargando, por favor inténtelo de nuevo más tarde.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or 'boxes' not in data or 'greenPoints' not in data or 'redPoints' not in data:
        return jsonify({'error': 'Datos inválidos proporcionados'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        result = sticker_generator.generate_stickers(main_image_base64, data['boxes'], data['greenPoints'], data['redPoints'])
        return jsonify({'base64List': list(map(lambda x: "data:image/png;base64" + "," + x, result))})
    except Exception as e:
        logger.error(f"Error en generación de stickers: {str(e)}")
        return jsonify({'error': f'Generación de stickers falló: {str(e)}'}), 500

@app.route('/api/stereoscopy', methods=['POST', 'OPTIONS'])
def api_stereoscopy():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and stereo_generator is None:
        return jsonify({'error': 'El modelo aún se está cargando, por favor inténtelo de nuevo más tarde.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or STEREOSCOPY_IMAGE_NAME not in data:
        return jsonify({'error': 'No se proporcionaron datos de imagen'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        pair_image_base64 = data[STEREOSCOPY_IMAGE_NAME].split(",")[1]
        settings = {key: value for key, value in data.items() if key != MAIN_IMAGE_NAME and key != STEREOSCOPY_IMAGE_NAME}

        result = stereo_generator.generate_stereo(main_image_base64, pair_image_base64, settings)
        prefix = "data:image/gif;base64" if settings.get("fileType") == "wiggle-gif" else data[MAIN_IMAGE_NAME].split(",")[0]
        return jsonify({'base64': prefix + "," + result})
    except Exception as e:
        logger.error(f"Error en generación de estereoscopía: {str(e)}")
        return jsonify({'error': f'Generación de estereoscopía falló: {str(e)}'}), 500

@app.route('/api/portrait_animation', methods=['POST', 'OPTIONS'])
def api_portrait_animation():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and portrait_animator is None:
        return jsonify({'error': 'El modelo aún se está cargando, por favor inténtelo de nuevo más tarde.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or PORTRAIT_ANIMATION_VIDEO not in data:
        return jsonify({'error': 'No se proporcionaron datos de imagen o video'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        animation_video_base64 = data[PORTRAIT_ANIMATION_VIDEO].split(",")[1]

        result = portrait_animator.animate(main_image_base64, animation_video_base64)
        if not result:
            return jsonify({'error': 'Falló la generación del retrato animado'}), 500
            
        return jsonify({'base64': data[PORTRAIT_ANIMATION_VIDEO].split(",")[0] + "," + result})
    except Exception as e:
        logger.error(f"Error en animación de retrato: {str(e)}")
        return jsonify({'error': f'Animación de retrato falló: {str(e)}'}), 500

@app.route('/api/filter', methods=['POST', 'OPTIONS'])
def api_filter():
    if request.method == 'OPTIONS':
        return '', 204
    if not TESTING and image_filter is None:
        return jsonify({'error': 'El servicio de filtros aún se está cargando, por favor inténtelo de nuevo más tarde.'}), 503
    data = request.get_json()
    if not data or MAIN_IMAGE_NAME not in data or 'filterType' not in data:
        return jsonify({'error': 'No se proporcionaron datos de imagen o tipo de filtro'}), 400

    try:
        main_image_base64 = data[MAIN_IMAGE_NAME].split(",")[1]
        filter_type = data['filterType']
        value = data.get('value', None)  # Valor opcional para filtros como brillo

        result = image_filter.apply_filter(main_image_base64, filter_type, value)
        if not result:
            return jsonify({'error': 'Falló la aplicación del filtro'}), 500
            
        # Retornar con el mismo prefijo que la entrada
        prefix = data[MAIN_IMAGE_NAME].split(",")[0]
        return jsonify({'base64': prefix + "," + result})
    except Exception as e:
        logger.error(f"Error en aplicación de filtro: {str(e)}")
        return jsonify({'error': f'Aplicación de filtro falló: {str(e)}'}), 500

def main(option):
    """Función para ejecutar el backend de manera independiente, sin necesidad del frontend para comprobar funcionamiento"""
    images = load_images_from_folder('images')
    if (option == "nst"):
        style_transfer.apply_style(images["Hedgehog.jpg"], images["Kandinsky.jpg"])
    elif (option == "ups"):
        pass
    elif (option == "bg_remove"):
        remove(images["Hedgehog.jpg"])
    elif (option == "stickers"):
        sticker_generator.generate_stickers(images["Hedgehog.jpg"], [], [], [])
    elif (option == "stereoscopy"):
        stereo_generator.generate_stereo(images["Hedgehog.jpg"], images["Hedgehog.jpg"], {})


def load_images_from_folder(folder):
    """Función para cargar archivos"""
    images = {}
    for filename in os.listdir(folder):
        if filename.endswith((".jpg", ".png")):
            images[filename] = base64.b64encode(open(os.path.join(folder, filename), "rb").read()).decode('utf-8')
    return images

# if __name__ == '__main__':
#     # Usar variable de entorno PORT, por defecto 5000
#     port = int(os.environ.get('PORT', 5000))
#     if not TESTING:
#         threading.Thread(target=load_models_async, daemon=True).start()
#     app.run(debug=False, port=port)
#     # Producción
#     app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)), debug=False)
#     # Pruebas: 
#     main("stereoscopy")