import os
import base64
import tempfile
import subprocess
import shutil
from pathlib import Path
import uuid
import cv2
import numpy as np

def portrait_animation(main_image_base64, animation_video_base64):
    """
    Use LivePortrait to animate a portrait image with a driving video
    
    Args:
        main_image_base64 (str): Base64 encoded string of the portrait image
        animation_video_base64 (str): Base64 encoded string of the driving video
    
    Returns:
        str: Base64 encoded string of the animated video result
    """
    # Create temporary directory to store files
    temp_dir = tempfile.mkdtemp()
    
    try:
        # Save base64 image to a temporary file
        image_path = os.path.join(temp_dir, f"source_{uuid.uuid4()}.jpg")
        with open(image_path, "wb") as img_file:
            img_file.write(base64.b64decode(main_image_base64))
        
        # Save base64 video to a temporary file
        video_path = os.path.join(temp_dir, f"driving_{uuid.uuid4()}.mp4")
        with open(video_path, "wb") as video_file:
            video_file.write(base64.b64decode(animation_video_base64))
        
        # Output path for the animated result
        output_dir = os.path.join(temp_dir, "animations")
        os.makedirs(output_dir, exist_ok=True)
        
        # Get the path to the LivePortrait directory
        current_dir = os.path.dirname(os.path.abspath(__file__))
        liveportrait_dir = os.path.join(current_dir, "..", "LivePortrait")
        
        # Get the path to the virtual environment
        venv_dir = os.path.join(current_dir, "..", "venv_artaichemy")
        
        # Create ffmpeg directory if it doesn't exist
        ffmpeg_dir = os.path.join(liveportrait_dir, "ffmpeg")
        if not os.path.exists(ffmpeg_dir):
            os.makedirs(ffmpeg_dir, exist_ok=True)
            
        # Copy ffmpeg executables to the ffmpeg directory if they don't exist there
        ffmpeg_exe = os.path.join(ffmpeg_dir, "ffmpeg.exe")
        ffprobe_exe = os.path.join(ffmpeg_dir, "ffprobe.exe")
        
        if not os.path.exists(ffmpeg_exe):
            source_ffmpeg = os.path.join(liveportrait_dir, "ffmpeg.exe")
            if os.path.exists(source_ffmpeg):
                shutil.copy2(source_ffmpeg, ffmpeg_exe)
        
        if not os.path.exists(ffprobe_exe):
            source_ffprobe = os.path.join(liveportrait_dir, "ffprobe.exe")
            if os.path.exists(source_ffprobe):
                shutil.copy2(source_ffprobe, ffprobe_exe)
        
        env = os.environ.copy()
        env["PATH"] = ffmpeg_dir + os.pathsep + liveportrait_dir + os.pathsep + env.get("PATH", "")

        # Add encoding variables to handle Unicode/emoji characters in Windows terminal
        env["PYTHONIOENCODING"] = "utf-8"  # Force Python to use UTF-8 for stdout/stderr
        env["PYTHONLEGACYWINDOWSSTDIO"] = "utf-8"  # For Windows-specific encoding issues
        env["RICH_EMOJI"] = "0"  # Disable emoji in rich library output
        env["NO_COLOR"] = "1"  # Disable colored output
        
        # Change to the LivePortrait directory to ensure proper path resolution
        original_dir = os.getcwd()
        os.chdir(liveportrait_dir)
        
        # Determine the Python interpreter path from the virtual environment
        if os.name == 'nt':  # Windows
            python_path = os.path.join(venv_dir, "Scripts", "python.exe")
        else:  # Linux/Mac
            python_path = os.path.join(venv_dir, "bin", "python")
        
        # Verify that the Python interpreter exists
        if not os.path.exists(python_path):
            print(f"Warning: Python interpreter not found at {python_path}, falling back to system Python")
            python_path = "python"
        
        # Build the command to execute LivePortrait inference using the virtual environment Python
        cmd = [
            python_path, 
            "inference.py",
            "-s", image_path,
            "-d", video_path,
            "--output_dir", output_dir
        ]
        
        print(f"Running LivePortrait with command: {' '.join(cmd)}")
        print(f"Using Python from: {python_path}")
        
        # Run with capturing detailed error information
        try:
            process = subprocess.run(
                cmd,
                env=env,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True
            )
            
            # Print detailed output for debugging
            print(f"LivePortrait return code: {process.returncode}")
            print(f"LivePortrait stdout: {process.stdout}")
            print(f"LivePortrait stderr: {process.stderr}")
            
            # Raise an error if the process failed
            if process.returncode != 0:
                raise subprocess.CalledProcessError(process.returncode, cmd, output=process.stdout, stderr=process.stderr)
                
        except subprocess.CalledProcessError as e:
            print(f"LivePortrait process error: {str(e)}")
            print(f"Command output: {e.output}")
            print(f"Command stderr: {e.stderr}")
            raise
        finally:
            # Change back to the original directory
            os.chdir(original_dir)
        
        # Find the output video - looking for the _concat.mp4 file which includes the side-by-side comparison
        output_base = f"{Path(image_path).stem}--{Path(video_path).stem}"
        output_video_path = os.path.join(output_dir, f"{output_base}_concat.mp4")
        
        # If concat video doesn't exist, try the regular output
        if not os.path.exists(output_video_path):
            output_video_path = os.path.join(output_dir, f"{output_base}.mp4")
        
        # Read and convert the output video to base64
        if os.path.exists(output_video_path):
            with open(output_video_path, "rb") as video_file:
                video_data = video_file.read()
                video_base64 = base64.b64encode(video_data).decode('utf-8')
                return video_base64
        else:
            print(f"Output video not found at {output_video_path}")
            # List files in output directory for debugging
            if os.path.exists(output_dir):
                print(f"Files in output directory: {os.listdir(output_dir)}")
            
            # If no output video is found, create a fallback error message as a video
            height, width = 400, 600
            fps = 30
            duration = 3  # seconds
            
            # Create a video showing the error
            fourcc = cv2.VideoWriter_fourcc(*'mp4v')
            error_video_path = os.path.join(temp_dir, "error.mp4")
            video = cv2.VideoWriter(error_video_path, fourcc, fps, (width, height))
            
            # Create blank frames with error text
            for _ in range(fps * duration):
                frame = np.zeros((height, width, 3), dtype=np.uint8)
                cv2.putText(frame, "Error processing video", (50, height//2-40), 
                           cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
                cv2.putText(frame, "Check LivePortrait logs", (50, height//2+40), 
                           cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
                video.write(frame)
            
            video.release()
            
            # Convert error video to base64
            with open(error_video_path, "rb") as video_file:
                video_data = video_file.read()
                video_base64 = base64.b64encode(video_data).decode('utf-8')
                return video_base64
    
    except Exception as e:
        # Handle any exceptions
        print(f"Error in portrait animation: {str(e)}")
        
        # Print more detailed error information for debugging
        import traceback
        traceback.print_exc()
        
        return ""
    
    finally:
        # Clean up temporary files
        try:
            shutil.rmtree(temp_dir, ignore_errors=True)
        except Exception as e:
            print(f"Error cleaning up temporary files: {str(e)}")