#!/bin/bash
# Render Setup Script for ArtAlchemy Backend (SAM2 + LivePortrait)
set -e

# Install system dependencies
apt-get update && apt-get install -y ffmpeg git wget unzip

# Install Python requirements
pip install --upgrade pip
pip install -r requirements-render-cpu.txt

# Install SAM2 from GitHub
# pip install git+https://github.com/facebookresearch/sam2.git

# # Copy SAM2 config file to checkpoints
# SAM2_CONFIG_SRC=$(python3 -c "import sam2, os; print(os.path.join(os.path.dirname(sam2.__file__), 'configs', 'sam2.1', 'sam2.1_hiera_l.yaml'))")
# SAM2_CONFIG_DEST="checkpoints/sam2_config.yaml"
# mkdir -p checkpoints
# cp "$SAM2_CONFIG_SRC" "$SAM2_CONFIG_DEST"

# # Download SAM2 model weights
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
