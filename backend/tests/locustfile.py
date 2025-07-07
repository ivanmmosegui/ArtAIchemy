import base64
import json
import os
from locust import HttpUser, task, between

class ArtAlchemyUser(HttpUser):
    wait_time = between(1, 3)
    
    def on_start(self):
        """Load test images from assets folder when user starts."""
        self.test_images = self._load_test_assets()
    
    def _load_test_assets(self):
        """Load actual test assets as base64 encoded data."""
        assets_dir = os.path.join(os.path.dirname(__file__), 'locust_inputs')
        images = {}
        
        # Load different test images
        asset_files = {
            'stickers_image': 'locust_stereo_left.png',
            'left_stereo': 'locust_stereo_left.png', 
            'right_stereo': 'locust_stereo_right.png', 
            'portrait_image': 'portrait.jpg',
            'animation_video': 'animation.mp4',
            'nst_content_image': 'nst_content_image.webp',
            'nst_style_image': 'nst_style_image.jpg'
        }
        
        for key, filename in asset_files.items():
            file_path = os.path.join(assets_dir, filename)
            if os.path.exists(file_path):
                with open(file_path, 'rb') as f:
                    encoded = base64.b64encode(f.read()).decode('utf-8')
                    
                    if filename.endswith('.mp4'):
                        mime_type = 'data:video/mp4;base64'
                    elif filename.endswith('.gif'):
                        mime_type = 'data:image/gif;base64'
                    elif filename.endswith('.png'):
                        mime_type = 'data:image/png;base64'
                    else:
                        mime_type = 'data:image/jpeg;base64'
                    
                    images[key] = f"{mime_type},{encoded}"
        
        return images
    
    @task()
    def bg_remove_test(self):
        """Test background removal with actual test image."""
        payload = {
            "mainImage": self.test_images['portrait_image']
        }
        self.client.post("/api/bg_remove", json=payload)

    @task()
    def set_bg_color_test(self):
        """Test background edit with actual test image."""
        payload = {
            "mainImage": self.test_images['portrait_image'],
            "color": "255,0,0"
        }
        self.client.post("/api/set_bg_color", json=payload)

    @task()
    def upscaling_test(self):
        """Test upscaling with actual test image."""
        payload = {
            "mainImage": self.test_images['portrait_image'],
            "scale": 4
        }
        self.client.post("/api/ups", json=payload)

    @task()
    def edit_filter_test(self):
        """Test image filter edition with actual test image."""
        payload = {
            "mainImage": self.test_images['portrait_image'],
            "filterType": "grayscale"
        }
        self.client.post("/api/filter", json=payload)
    
    @task()
    def nst_test(self):
        """Test Neural Style Transfer with actual test images."""
        payload = {
            "mainImage": self.test_images['nst_content_image'],
            "styleImage": self.test_images['nst_style_image']
        }
        self.client.post("/api/nst", json=payload)
    
    @task()
    def stereoscopy_sidebyside_test(self):
        """Test stereoscopy with actual test images."""
        payload = {
            "mainImage": self.test_images['left_stereo'],
            "pairImage": self.test_images['right_stereo'],
            'fileType': 'side-by-side', 
            'outputFormat': 'png', 
            'outputFilename': 'output', 
            'border': {
                'width': 1, 
                'color': {
                    'r': 0, 
                    'g': 0, 
                    'b': 0, 
                    'a': 1
                }
            }, 
            'mode': 'cross-eye', 
            'squash': False, 
            'dividerWidth': 0
            }
        self.client.post("/api/stereoscopy", json=payload)
    
    @task()
    def stereoscopy_anaglyph_test(self):
        """Test stereoscopy with actual test images."""
        payload = {
            "mainImage": self.test_images['left_stereo'],
            "pairImage": self.test_images['right_stereo'],
            'fileType': 'anaglyph', 
            'outputFormat': 'png', 
            'outputFilename': 'output',
            'method': 'color', 
            'colorScheme': 'red-cyan',
            'lumaCoding': 'rgb',
            'dividerWidth': 0
        }
        self.client.post("/api/stereoscopy", json=payload)
    
    @task()
    def stereoscopy_wigglygif_test(self):
        """Test stereoscopy with actual test images."""
        payload = {
            "mainImage": self.test_images['left_stereo'],
            "pairImage": self.test_images['right_stereo'],
            'fileType': 'wiggle-gif', 
            'outputFormat': 'gif', 
            'outputFilename': 'output', 
            'duration': 100
        }
        self.client.post("/api/stereoscopy", json=payload)
    
    @task()
    def stickers_test(self):
        """Test stickers with actual test image."""
        payload = {
            "mainImage": self.test_images['stickers_image'],
            "boxes": [[73, 656, 309, 943], [1334, 309, 1769, 596]],
            "greenPoints": [],
            "redPoints": []
        }
        self.client.post("/api/stickers", json=payload)
    
    @task()
    def portrait_animation_test(self):
        """Test portrait animation with actual test files."""
        payload = {
            "mainImage": self.test_images['portrait_image'],
            "animationVideo": self.test_images['animation_video']
        }
        self.client.post("/api/portrait_animation", json=payload)
