#!/bin/bash

# WSL/Linux Setup Script for ArtAlchemy Backend
# Note: Run this script from WSL (Ubuntu/Debian) or Linux

# Update system packages
sudo apt update && sudo apt upgrade -y

# Install required system dependencies
sudo apt install -y curl git python3-venv python3-pip build-essential python3-dev wget unzip ffmpeg

# Clone SAM2 repository
git clone https://github.com/facebookresearch/sam2.git

# Create Python virtual environment
python3 -m venv venv_artaichemy

# Activate virtual environment
source venv_artaichemy/bin/activate

# Upgrade pip
pip install --upgrade pip

# Install Python requirements
pip install -r requirements.txt

# Install SAM2
python -m pip install git+https://github.com/facebookresearch/sam2.git

# Create checkpoints directory and download model
mkdir -p checkpoints
wget -O checkpoints/sam2.1_hiera_l.pt https://dl.fbaipublicfiles.com/segment_anything_2/092824/sam2.1_hiera_large.pt

# Install patch_ng
pip install patch_ng

# Clone and setup LivePortrait
git clone https://github.com/KwaiVGI/LivePortrait.git
cd LivePortrait

# Install LivePortrait requirements
pip install -r requirements.txt

# Download pretrained weights
pip install huggingface_hub
huggingface-cli download KwaiVGI/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"

# Download ffmpeg and ffprobe (already installed via apt)
# These are already available system-wide via ffmpeg package

cd ..

echo "Setup completed!"
echo "To activate the virtual environment, run:"
echo "source venv_artaichemy/bin/activate"
echo ""
echo "To run the application:"
echo "python app.py"