#!/bin/bash
# Script de Configuración de Render para Backend de ArtAlchemy (SAM2 + LivePortrait)
set -e

# Instalar dependencias del sistema
apt-get update && apt-get install -y ffmpeg git wget unzip

# Instalar requisitos de Python
pip install --upgrade pip
pip install -r requirements-render-cpu.txt

# Instalar SAM2 desde GitHub
pip install git+https://github.com/facebookresearch/sam2.git

# Descargar pesos del modelo SAM2
cd options
mkdir -p checkpoints
wget -nc -O checkpoints/sam2.1_hiera_l.pt https://dl.fbaipublicfiles.com/segment_anything_2/092824/sam2.1_hiera_large.pt
cd ..

# Instalar patch_ng
pip install patch_ng

# Clonar y configurar LivePortrait
if [ ! -d "LivePortrait" ]; then
  git clone https://github.com/KwaiVGI/LivePortrait.git
fi
cd LivePortrait
pip install -r requirements.txt
pip install huggingface_hub
# Descargar pesos preentrenados
huggingface-cli download KwaiVGI/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
cd ..

# Imprimir mensaje de éxito
echo "[Configuración Render] Todas las dependencias y modelos instalados exitosamente."
