FROM nvidia/cuda:11.8.0-cudnn8-devel-ubuntu22.04

WORKDIR /app

RUN apt-get update && apt-get install -y \
    libgl1-mesa-glx \
    libglib2.0-0 \
    python3.11 \
    python3-pip \
    python3-venv \
    python3.11-venv \
    build-essential \
    git \
    curl \
    unzip \
    ffmpeg \
    && rm -rf /var/lib/apt/lists/*

RUN mkdir -p checkpoints

COPY requirements.txt .

COPY setup.sh .
COPY gpu-settings ./gpu-settings

ENV DEBIAN_FRONTEND=noninteractive
ENV PYTHONUNBUFFERED=1

# script para setup de docker
RUN cat setup.sh | \
    # Remove Windows-specific commands
    grep -v "cuda_11_8.exe\|powershell\|xcopy" | \
    # Remove virtual env creation (we're using system Python)
    grep -v "python -m venv" | \
    # Remove conda lines
    grep -v "conda" > docker_setup.sh && \
    chmod +x docker_setup.sh

RUN ./docker_setup.sh

RUN pip install -r requirements.txt
RUN pip3 install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118

# Copiar resto de la aplicación
COPY . .

EXPOSE 5000

CMD ["python3", "app.py"]