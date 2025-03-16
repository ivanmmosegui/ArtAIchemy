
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