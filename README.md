# ArtAIchemy

*[Read in Spanish / Leer en español](README.es.md)*

An AI-powered image processing web application that offers multiple image manipulation and editing tools using state-of-the-art deep learning models.

## About the Project 

### Context

**ArtAIchemy** is an artwork modernization platform whose main goal is to bring art closer to society. To achieve this, it provides a series of operations that allow transforming images creatively, using artificial intelligence techniques and other advanced tools.

This project was developed as a Bachelor's Thesis at the **[University of Oviedo (UNIOVI)](https://www.uniovi.es/)** and under the framework of the **[HP SCDS Technological Observatory](https://hpscds.com/innovacion/observatorio-tecnologico/observatorio-hp-2024-2025/)** program. ArtAIchemy received a grade of 10 (with honors) and was one of the 12 finalists in the 2024-2025 edition.

> [!WARNING]
> Due to economic reasons, the backend is not available in production. Under the [installation](#installation) section you can see how to set up the application, and under [execution](#execution) how to test it completely.
> 
> This original code comes from the private repository hosted on the HP SCDS corporate GitLab and has been published here for demonstration purposes. It corresponds to the exact version that was evaluated as a Bachelor's Thesis; the only changes made are the inclusion of these README files to document the project.

### Motivation
In a context where artificial intelligence is becoming increasingly important in various fields, we are seeing the development of a huge number of tools and models that offer more versatility, effectiveness, and productivity in existing tasks, as well as opening up new avenues for progress. This is evident in technological and industrial branches, although there are fields where its integration is still in an early phase and there is immense potential left to unlock.

In art, there is a constant search for ways to bring artworks closer to the general public and create new experiences of enjoyment through technology. However, the integration of artificial intelligence is still in an early phase and it is only recently that different products have emerged to take advantage of it.

Nevertheless, accessibility is quite limited, as many of the functions offered by these products are paid and/or their interface is too complex to be used by the general public. Therefore, a niche opens up for solutions that use AI to offer the transformation and personalization of artworks in a simple and open manner.

Furthermore, the interest of the general public can be cultivated by selecting operations linked to popular and socially relevant elements. A clear example is humor. In messaging applications and social networks, stickers have been consolidated as a graphic and playful form of emotional communication, on the same level as emoticons. In this same vein is portrait animation, which allows static characters to be endowed with expressiveness, with the potential to create a more emotional connection with the viewer or for humorous purposes.

On the other hand, a new visual dimension can be sought for images and artworks. Stereoscopy allows adding depth, while other concepts such as Neural Style Transfer allow combining different visual styles.
Thus, this project is framed at the intersection between art and artificial intelligence, with the goal of implementing an accessible and creative platform that offers modernization tools for images and artworks. Through functions such as sticker generation, portrait animation, stereoscopy, and style transfer, it seeks not only to bring art to a wider audience but also to encourage experimentation and creative play with cultural heritage and classical images.

### Features (What it consists of)

#### AI Content Generation
- **Neural Style Transfer (NST)**: Applies the artistic style of one image to another using TensorFlow.
- **Sticker Generation**: Automatically creates custom stickers using SAM2 (Segment Anything Model 2) for intelligent segmentation.
- **Portrait Animation**: Animates static portraits using LivePortrait to create realistic videos.

#### Stereoscopy
- **Side-by-Side**: Creates side-by-side stereoscopic images with multiple viewing modes.
- **Anaglyphs**: Generates 3D images using red-cyan color filters.
- **Wiggle GIFs**: Produces stereoscopic animations that simulate a 3D effect.

### Architecture

- **Backend (Python/Flask)**: Flask framework with CORS, integrating AI models like SAM2, LivePortrait, TensorFlow, and OpenCV.
- **Frontend (Angular)**: Angular with TypeScript, styled with Tailwind CSS, and tested using Playwright.

#### Image Processing
- **Background Removal**: Automatically removes image backgrounds using rembg.
- **Background Color Change**: Replaces the background with any custom color.
- **Image Filters**: Applies diverse filters such as blur, sharpen, grayscale, sepia, invert, and themed color filters.
- **Image Upscaling**: Enhances image resolution using EDSR and ESPCN models.

## Installation
The first step is the installation of the base software. The prior installation of the following tools is required:
 - Python 3.12
 - Node.js 18+ and npm
 - CUDA 11.8 (optional, for GPU acceleration)
Once installed, they can be verified with the following commands in the console:
```
python --version # Must be 3.12.x
node --version # Must be 18.x or higher
npm --version
git --version
nvidia-smi # Must be 11.8
```
At this point, you can start installing the subsystems. The order is not relevant; here we start with the backend. To do this, access the directory and create a Python virtual environment. The name given in this example is `venv_artaichemy`. This way, all dependencies can be installed without needing to do it globally, that is, on the system itself.
```cmd
# 1. Navigate to the backend directory
cd backend
# 2. Create the Python virtual environment
python -m venv venv_artaichemy
# 3. Activate the virtual environment
# Windows:
venv_artaichemy\Scripts\activate
```
To install the dependencies, a setup.sh script is provided that automates the process. It includes the Windows commands necessary for a complete installation. Git Bash is required to run it.
```bash
./setup.sh
```
If you want to run the tests, you can install the libraries defined in the text file `requirements-test.txt`.
```cmd
pip install -r requirements-test.txt
```
The next step is to configure the frontend. To do this, navigate to the directory and install using npm.
```cmd
cd frontend # If you are in the backend from the previous step, do cd ../frontend
npm install
```
## Execution
As before, the order of execution of the subsystems is not relevant. Starting with the backend, navigate to the directory, activate the virtual environment, and run `app.py`.
```cmd
cd backend # from the base directory
python app.py
```
A series of informational messages about the initialization process will be displayed. The message that determines that the backend is ready is the following:
```cmd
cd frontend # from the base directory
ng serve
```
When it is initialized, a message like the following is displayed, indicating that the application is accessible locally from port 4200:
```cmd
➜ Local: http://localhost:4200/
```
This way, the application can now be used entirely locally. Note that the configuration of both subsystems is for development and not for production. For the latter, the deployed application is available.

### License & Credits
- **Author**: Iván Menéndez Mosegui (University of Oviedo)
- Licensed under the **MIT License**.

### Citations

Here are the citations for the projects corresponding to the models used:

**SAM2:**
```bibtex
@article{ravi2024sam2,
  title={SAM 2: Segment Anything in Images and Videos},
  author={Ravi, Nikhila and Gabeur, Valentin and Hu, Yuan-Ting and Hu, Ronghang and Ryali, Chaitanya and Ma, Tengyu and Khedr, Haitham and R{\"a}dle, Roman and Rolland, Chloe and Gustafson, Laura and Mintun, Eric and Pan, Junting and Alwala, Kalyan Vasudev and Carion, Nicolas and Wu, Chao-Yuan and Girshick, Ross and Doll{\'a}r, Piotr and Feichtenhofer, Christoph},
  journal={arXiv preprint arXiv:2408.00714},
  url={https://arxiv.org/abs/2408.00714},
  year={2024}
}
```

**LivePortrait:**
```bibtex
@article{guo2024liveportrait,
  title   = {LivePortrait: Efficient Portrait Animation with Stitching and Retargeting Control},
  author  = {Guo, Jianzhu and Zhang, Dingyun and Liu, Xiaoqiang and Zhong, Zhizhou and Zhang, Yuan and Wan, Pengfei and Zhang, Di},
  journal = {arXiv preprint arXiv:2407.03168},
  year    = {2024}
}
```
