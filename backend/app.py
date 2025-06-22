from flask import Flask
from flask_cors import CORS
import os
import logging
from routes import register_routes
from utils import test_models
from utils import load_images_from_folder
from models import initialize_models

# Setup logging
logging.basicConfig(level=logging.INFO, 
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Configuration
TESTING = os.environ.get('TESTING', 'False').lower() in ['true', '1', 'yes']

# Create Flask app
app = Flask(__name__)

# Configure CORS based on environment
# if TESTING:
#     # Allow all origins during testing
#     logger.info("CORS enabled for all origins in testing mode")
#     CORS(app, resources={r"/*": {"origins": "*"}}, allow_headers="*", expose_headers="*", methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"])
# else:
#     # Production: Allow specific origins
#     CORS(app, origins=[
#         "https://artaichemy.netlify.app",  #Replace with your actual Netlify domain
#         "http://localhost:4200",  # For local development
#         "http://localhost:4201"   # For testing
#     ])
CORS(app)
initialize_models()
register_routes(app)

# if __name__ == '__main__':
#     port = int(os.environ.get('PORT', 5000))
#     debug = False
#     logger.info(f"Starting ArtAlchemy Backend")
#     logger.info(f"Testing mode: {TESTING}")
#     logger.info(f"Debug mode: {debug}")
#     logger.info(f"Port: {port}")
    
#     app.run(debug=debug, port=port)




# Removed redundant function definitions that shadow imports
# main() and load_images_from_folder() are already imported from utils