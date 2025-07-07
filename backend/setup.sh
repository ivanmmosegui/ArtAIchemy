# Script de Configuración de Windows para Backend de ArtAlchemy (SAM2 + LivePortrait)

# Crear entorno virtual
python -m venv venv_artaichemy

# Activar entorno virtual (usuario debe ejecutar esto manualmente)
Write-Host "Para activar el entorno virtual, ejecute: venv_artaichemy\Scripts\Activate.ps1"

# Instalar requisitos de Python
pip install --upgrade pip
pip install -r requirements.txt

# Instalar SAM2 desde GitHub
pip install git+https://github.com/facebookresearch/sam2.git

# Crear directorio y descargar pesos del modelo SAM2
if (-not (Test-Path "checkpoints")) {
    New-Item -ItemType Directory -Path "checkpoints"
}
$sam2ModelPath = "checkpoints\sam2.1_hiera_l.pt"
if (-not (Test-Path $sam2ModelPath)) {
    Write-Host "Descargando pesos del modelo SAM2..."
    Invoke-WebRequest -Uri "https://dl.fbaipublicfiles.com/segment_anything_2/092824/sam2.1_hiera_large.pt" -OutFile $sam2ModelPath
}

# Instalar patch_ng
pip install patch_ng

# Instalar huggingface_hub para descargas
pip install huggingface_hub

# Clonar y configurar LivePortrait
if (-not (Test-Path "LivePortrait")) {
    Write-Host "Clonando repositorio LivePortrait..."
    git clone https://github.com/KwaiVGI/LivePortrait.git
}

Set-Location LivePortrait
pip install -r requirements.txt

# Descargar pesos preentrenados usando huggingface-cli
Write-Host "Descargando pesos preentrenados de LivePortrait..."
huggingface-cli download KwaiVGI/LivePortrait --local-dir pretrained_weights --exclude "*.git*" "README.md" "docs"

# Descargar ffmpeg y ffprobe para Windows
Write-Host "Descargando ffmpeg para Windows..."
if (-not (Test-Path "ffmpeg.exe")) {
    Invoke-WebRequest -Uri "https://huggingface.co/lj1995/VoiceConversionWebUI/resolve/main/ffmpeg.exe" -OutFile "ffmpeg.exe"
}
if (-not (Test-Path "ffprobe.exe")) {
    Invoke-WebRequest -Uri "https://huggingface.co/lj1995/VoiceConversionWebUI/resolve/main/ffprobe.exe" -OutFile "ffprobe.exe"
}

# Crear directorio ffmpeg y mover los ejecutables
Write-Host "Organizando archivos ffmpeg en directorio dedicado..."
if (-not (Test-Path "ffmpeg")) {
    New-Item -ItemType Directory -Path "ffmpeg"
}
if (Test-Path "ffmpeg.exe") {
    Move-Item "ffmpeg.exe" "ffmpeg\ffmpeg.exe" -Force
    Write-Host "ffmpeg.exe movido a directorio ffmpeg/"
}
if (Test-Path "ffprobe.exe") {
    Move-Item "ffprobe.exe" "ffmpeg\ffprobe.exe" -Force
    Write-Host "ffprobe.exe movido a directorio ffmpeg/"
}

Set-Location ..

# Configuración opcional de GPU (CUDA)
Write-Host "Para configuración de GPU, ejecute los comandos en la sección de gpu-settings manualmente"

# Imprimir mensaje de éxito
Write-Host "[Configuración Windows] Todas las dependencias y modelos instalados exitosamente."
Write-Host "Recuerde activar el entorno virtual con: venv_artaichemy\Scripts\Activate.ps1"