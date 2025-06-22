import logging
from waitress import serve
from app import app
import os

logger = logging.getLogger(__name__)

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    host = os.environ.get('HOST', '0.0.0.0')
    threads = int(os.environ.get('THREADS', 4))
    
    logger.info(f"🚀 Starting ArtAlchemy Backend with Waitress")
    logger.info(f"   Host: {host}:{port}")
    logger.info(f"   Threads: {threads}")
    logger.info(f"models.py: PORT env var = '{os.environ.get('PORT')}'")
    
    serve(app, host=host, port=port, threads=threads)
