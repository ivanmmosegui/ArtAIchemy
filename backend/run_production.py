from waitress import serve
from app import app
import os

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    host = os.environ.get('HOST', '0.0.0.0')
    threads = int(os.environ.get('THREADS', 4))
    
    print(f"🚀 Starting ArtAlchemy Backend with Waitress")
    print(f"   Host: {host}:{port}")
    print(f"   Threads: {threads}")
    
    serve(app, host=host, port=port, threads=threads)
