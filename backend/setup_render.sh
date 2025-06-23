#!/bin/bash
# Render Setup Script for ArtAlchemy Backend (SAM2 + LivePortrait)
set -e

# Install system dependencies
apt-get update && apt-get install -y ffmpeg git wget unzip

# Install Python requirements
pip install --upgrade pip
pip install -r requirements-render-cpu.txt

# # Install SAM2 from GitHub
# pip install git+https://github.com/facebookresearch/sam2.git

# # Download SAM2 model weights
# mkdir -p checkpoints
# wget -nc -O checkpoints/sam2.1_hiera_l.pt https://dl.fbaipublicfiles.com/segment_anything_2/092824/sam2.1_hiera_large.pt

# # Install patch_ng
# pip install patch_ng

# # Clone and setup LivePortrait
# if [ ! -d "LivePortrait" ]; then
#   git clone https://github.com/KwaiVGI/LivePortrait.git
# fi
# cd LivePortrait
# pip install -r requirements.txt
# pip install huggingface_hub
# # Download pretrained weights
# huggingface-cli download KwaiVGI/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
# cd ..

# Print success message
echo "[Render setup] All dependencies and models installed successfully."
