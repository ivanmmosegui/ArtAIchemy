import os
import base64
import tempfile
import subprocess
import shutil
from pathlib import Path
import uuid
import cv2
import numpy as np
import sys


class PortraitAnimator:
    def __init__(self):
        # Inicializar rutas y configuraciones al crear el objeto
        print("Inicializando PortraitAnimator...")
        self.setup_paths()
        print("PortraitAnimator inicializado")
        
    def setup_paths(self):
        # Configurar rutas al directorio LivePortrait y modelos
        
        # Obtener directorio base (carpeta backend)
        current_dir = os.path.dirname(os.path.abspath(__file__))
        base_dir = os.path.abspath(os.path.join(current_dir, os.pardir))
        
        # Configurar rutas
        self.liveportrait_dir = os.path.join(base_dir, "LivePortrait")
        self.venv_dir = os.path.join(base_dir, "venv_artaichemy")
        self.liveportrait_script = os.path.join(self.liveportrait_dir, "inference.py")
        self.ffmpeg_dir = os.path.join(self.liveportrait_dir, "ffmpeg")
        self.ffmpeg_exe = os.path.join(self.ffmpeg_dir, "ffmpeg.exe")
        self.ffprobe_exe = os.path.join(self.ffmpeg_dir, "ffprobe.exe")
        
        # Verificar rutas
        if not os.path.exists(self.liveportrait_dir):
            print(f"Advertencia: Directorio LivePortrait no encontrado en {self.liveportrait_dir}")
        
        if not os.path.exists(self.liveportrait_script):
            print(f"Advertencia: Script de inferencia LivePortrait no encontrado en {self.liveportrait_script}")
        
        # Determinar la ruta del intérprete de Python
        if os.name == 'nt':  # Windows
            self.python_path = os.path.join(self.venv_dir, "Scripts", "python.exe")
        else:  # Linux/Mac
            self.python_path = os.path.join(self.venv_dir, "bin", "python")
        
        # Verificar intérprete de Python
        if not os.path.exists(self.python_path):
            print(f"Advertencia: Intérprete de Python no encontrado en {self.python_path}, usando Python del sistema")
            self.python_path = sys.executable
    
    def animate(self, portrait_base64, animation_video_base64):
        # Crear directorio temporal para archivos
        temp_dir = tempfile.mkdtemp()
        
        try:
            # Guardar imagen base64 en un archivo temporal
            image_path = os.path.join(temp_dir, f"source_{uuid.uuid4()}.jpg")
            with open(image_path, "wb") as img_file:
                img_file.write(base64.b64decode(portrait_base64))
            
            # Guardar video base64 en un archivo temporal
            video_path = os.path.join(temp_dir, f"driving_{uuid.uuid4()}.mp4")
            with open(video_path, "wb") as video_file:
                video_file.write(base64.b64decode(animation_video_base64))
            
            # Ruta de salida para el resultado animado
            output_dir = os.path.join(temp_dir, "animations")
            os.makedirs(output_dir, exist_ok=True)
            
            # Crear directorio ffmpeg si no existe
            if not os.path.exists(self.ffmpeg_dir):
                os.makedirs(self.ffmpeg_dir, exist_ok=True)
                
            # Copiar ejecutables ffmpeg al directorio ffmpeg si no existen
            if not os.path.exists(self.ffmpeg_exe):
                source_ffmpeg = os.path.join(self.liveportrait_dir, "ffmpeg.exe")
                if os.path.exists(source_ffmpeg):
                    shutil.copy2(source_ffmpeg, self.ffmpeg_exe)
            
            if not os.path.exists(self.ffprobe_exe):
                source_ffprobe = os.path.join(self.liveportrait_dir, "ffprobe.exe")
                if os.path.exists(source_ffprobe):
                    shutil.copy2(source_ffprobe, self.ffprobe_exe)
            
            env = os.environ.copy()
            env["PATH"] = self.ffmpeg_dir + os.pathsep + self.liveportrait_dir + os.pathsep + env.get("PATH", "")

            # Añadir variables de codificación para manejar caracteres Unicode/emoji en la terminal de Windows
            env["PYTHONIOENCODING"] = "utf-8"  # Forzar a Python a usar UTF-8 para stdout/stderr
            env["PYTHONLEGACYWINDOWSSTDIO"] = "utf-8"  # Para problemas de codificación específicos de Windows
            env["RICH_EMOJI"] = "0"  # Deshabilitar emoji en la salida de la biblioteca rich
            env["NO_COLOR"] = "1"  # Deshabilitar salida coloreada
            
            # Cambiar al directorio LivePortrait para asegurar la resolución correcta de rutas
            original_dir = os.getcwd()
            os.chdir(self.liveportrait_dir)
            
            # Construir el comando para ejecutar la inferencia de LivePortrait usando el intérprete de Python del entorno virtual
            cmd = [
                self.python_path, 
                "inference.py",
                "-s", image_path,
                "-d", video_path,
                "--output_dir", output_dir
            ]
            
            print(f"Ejecutando LivePortrait con comando: {' '.join(cmd)}")
            print(f"Usando Python desde: {self.python_path}")
            
            # Ejecutar capturando información detallada de errores
            try:
                process = subprocess.run(
                    cmd,
                    env=env,
                    stdout=subprocess.PIPE,
                    stderr=subprocess.PIPE,
                    text=True
                )
                
                # Imprimir salida detallada para depuración
                print(f"Código de retorno de LivePortrait: {process.returncode}")
                print(f"Salida estándar de LivePortrait: {process.stdout}")
                print(f"Salida de error de LivePortrait: {process.stderr}")
                
                # Lanzar error si el proceso falló
                if process.returncode != 0:
                    raise subprocess.CalledProcessError(process.returncode, cmd, output=process.stdout, stderr=process.stderr)
                    
            except subprocess.CalledProcessError as e:
                print(f"Error en proceso LivePortrait: {str(e)}")
                print(f"Salida del comando: {e.output}")
                print(f"Error del comando: {e.stderr}")
                raise
            finally:
                # Volver al directorio original
                os.chdir(original_dir)
            
            # Buscar el video de salida - buscando el archivo _concat.mp4 que incluye la comparación lado a lado
            output_base = f"{Path(image_path).stem}--{Path(video_path).stem}"
            output_video_path = os.path.join(output_dir, f"{output_base}_concat.mp4")
            
            # Si el video concat no existe, probar la salida regular
            if not os.path.exists(output_video_path):
                output_video_path = os.path.join(output_dir, f"{output_base}.mp4")
            
            # Leer y convertir el video de salida a base64
            if os.path.exists(output_video_path):
                with open(output_video_path, "rb") as video_file:
                    video_data = video_file.read()
                    video_base64 = base64.b64encode(video_data).decode('utf-8')
                    return video_base64
            else:
                print(f"Video de salida no encontrado en {output_video_path}")
                # Listar archivos en el directorio de salida para depuración
                if os.path.exists(output_dir):
                    print(f"Archivos en el directorio de salida: {os.listdir(output_dir)}")
                
                return self.create_error_video(temp_dir)
        
        except Exception as e:
            # Manejar cualquier excepción
            print(f"Error en animación de retrato: {str(e)}")
            
            # Imprimir información detallada de error para depuración
            import traceback
            traceback.print_exc()
            
            return ""
        
        finally:
            # Limpiar archivos temporales
            try:
                shutil.rmtree(temp_dir, ignore_errors=True)
            except Exception as e:
                print(f"Error limpiando archivos temporales: {str(e)}")
    
    def create_error_video(self, temp_dir):
        # Crear un video de mensaje de error como respaldo si la animación falla
        height, width = 400, 600
        fps = 30
        duration = 3  # segundos
        
        # Crear un video mostrando el error
        fourcc = cv2.VideoWriter_fourcc(*'mp4v')
        error_video_path = os.path.join(temp_dir, "error.mp4")
        video = cv2.VideoWriter(error_video_path, fourcc, fps, (width, height))
        
        # Crear frames en blanco con texto de error
        for _ in range(fps * duration):
            frame = np.zeros((height, width, 3), dtype=np.uint8)
            cv2.putText(frame, "Error procesando video", (50, height//2-40), 
                       cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
            cv2.putText(frame, "Revisar logs de LivePortrait", (50, height//2+40), 
                       cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
            video.write(frame)
        
        video.release()
        
        # Convertir video de error a base64
        with open(error_video_path, "rb") as video_file:
            video_data = video_file.read()
            video_base64 = base64.b64encode(video_data).decode('utf-8')
            return video_base64


# Para compatibilidad hacia atrás
def portrait_animation(portrait_base64, animation_video_base64):
    animator = PortraitAnimator()
    return animator.animate(portrait_base64, animation_video_base64)