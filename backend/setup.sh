
# conda create -n conda-artaichemy python=3.11
# conda activate conda-artaichemy

git clone https://github.com/facebookresearch/sam2.git
# cd sam2
# pip install -e .
# cd ..

python -m venv venv_artaichemy

pip install -r requirements.txt
pip3 install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118

python -m pip install git+https://github.com/facebookresearch/sam2.git
mkdir checkpoints
curl -L -o checkpoints/sam2.1_hiera_l.pt https://dl.fbaipublicfiles.com/segment_anything_2/092824/sam2.1_hiera_large.pt

pip install patch_ng
git clone https://github.com/KwaiVGI/LivePortrait.git
cd LivePortrait
pip install -r requirements.txt
huggingface-cli download KwaiVGI/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"
curl -L -o ffmpeg.exe https://huggingface.co/lj1995/VoiceConversionWebUI/resolve/main/ffmpeg.exe
curl -L -o ffprobe.exe https://huggingface.co/lj1995/VoiceConversionWebUI/resolve/main/ffprobe.exe
cd ..
# Instalacion de CUDA para aceleración por GPU (OPCIONAL)
cd gpu-settings
cuda_11_8.exe -s
mkdir cuda
powershell -Command "Expand-Archive -Path cudnn_11_8.zip -DestinationPath cuda -Force"
powershell -Command "Get-ChildItem -Path \"cuda\" -Directory | Rename-Item -NewName \"cudnn\""
xcopy /s /y cuda\cudnn\bin\* 'C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\'
xcopy /s /y cuda\cudnn\lib\x64\* 'C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\lib\x64\'
xcopy /s /y cuda\cudnn\include\* 'C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include\'