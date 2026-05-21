# ArtAIchemy

*[Leer en inglés / Read in English](README.md)*

Una aplicación web de procesamiento de imágenes impulsada por IA que ofrece múltiples herramientas de manipulación y edición utilizando modelos de deep learning de última generación.

## Sobre el Proyecto 

### Contexto

**ArtAIchemy** es una plataforma de modernización de obras de arte cuyo objetivo principal es acercar el arte a la sociedad. Para ello, ofrece una serie de operaciones que permiten transformar imágenes de forma creativa, utilizando técnicas de inteligencia artificial y otras herramientas avanzadas.

Este proyecto ha sido desarrollado como Trabajo de Fin de Grado en la **[Universidad de Oviedo (UNIOVI)](https://www.uniovi.es/)** y bajo el marco del programa del **[Observatorio Tecnológico de HP SCDS](https://hpscds.com/innovacion/observatorio-tecnologico/observatorio-hp-2024-2025/)**. ArtAIchemy ha recibido una calificación de 10 (matrícula de honor) y ha sido uno de los 12 finalistas de la edición 2024-2025.

> [!WARNING]
> Por motivos económicos, no se dispone del backend en producción. En la sección de [instalación](#instalación) se explica cómo configurar la aplicación, y en la de [ejecución](#ejecución) cómo probarla en su totalidad.
> 
> Este código original procede del repositorio privado alojado en el GitLab corporativo de HP SCDS y se ha publicado aquí con fines demostrativos. Corresponde a la versión exacta que fue evaluada como Trabajo de Fin de Grado; los únicos cambios realizados corresponden a la inclusión de estos archivos README para documentar el proyecto.

### Motivación
En un contexto en el que la inteligencia artificial adquiere cada vez más importancia en diversos ámbitos, vemos cómo se desarrollan un número ingente de herramientas y modelos para ofrecer más versatilidad, efectividad y productividad en tareas existentes, así como ofrecer nuevas vías de progreso. Esto es evidente en ramas tecnológicas e industriales, aunque hay frentes donde su integración aún está en una fase temprana y hay un inmenso potencial por desbloquear.

En el arte, se buscan constantemente formas para acercar las obras al público general y crear nuevas experiencias de disfrute por medio de la tecnología. No obstante, la integración de la inteligencia artificial aún se encuentra en una fase temprana y es desde hace poco que han ido apareciendo diferentes productos que saquen provecho de ella.

Sin embargo, la accesibilidad es bastante limitada, ya que muchas de las funciones que ofrecen estos productos son de pago y/o su interfaz es demasiado compleja como para que pueda ser utilizada por el público general. De esta forma, se abre un nicho para soluciones que empleen la IA para ofrecer la transformación y personalización de obras artísticas de manera sencilla y abierta.

Además, se puede cultivar el interés del público general mediante la selección de operaciones vinculadas a elementos populares y socialmente relevantes. Un claro ejemplo es el humor. En aplicaciones de mensajería y redes sociales, los stickers se han consolidado como una forma gráfica y lúdica de comunicación emocional, al mismo nivel que los emoticonos. En esta misma línea se encuentra la animación de retratos, que permite dotar de expresividad a personajes estáticos, con el potencial de crear una conexión más emocional con el espectador o con fines humorísticos.

Por otro lado, se puede buscar una nueva dimensión visual a las imágenes y obras. La estereoscopía permite añadir profundidad, mientras que otros conceptos como el Neural Style Transfer permiten combinar estilos visuales distintos.
Así, este proyecto se enmarca en la intersección entre arte e inteligencia artificial, con el objetivo de implementar una plataforma accesible y creativa que ofrezca herramientas de modernización de imágenes y obras artísticas. A través de funciones como la generación de stickers, la animación de retratos, la estereoscopía y la transferencia de estilo, se busca no solo acercar el arte a un público más amplio, sino también incentivar la experimentación y el juego creativo con patrimonio cultural e imágenes clásicas.

### Características (En qué consiste)

#### Generación de Contenido con IA
- **Transferencia de Estilo Neural (NST)**: Aplica el estilo artístico de una imagen a otra usando TensorFlow.
- **Generación de Stickers**: Crea stickers automáticamente usando SAM2 (Segment Anything Model 2) para segmentación inteligente.
- **Animación de Retratos**: Anima retratos estáticos usando LivePortrait para crear videos realistas.

#### Estereoscopía
- **Side-by-Side**: Crea imágenes estereoscópicas lado a lado con múltiples modos de visualización.
- **Anaglifos**: Genera imágenes 3D con filtros de color rojo-cian.
- **GIFs Wiggle**: Produce animaciones estereoscópicas que crean un efecto 3D.

### Arquitectura

- **Backend (Python/Flask)**: Framework Flask con CORS, integrando modelos de IA como SAM2, LivePortrait, TensorFlow y OpenCV.
- **Frontend (Angular)**: Angular con TypeScript, estilos con Tailwind CSS y testing con Playwright.

#### Procesamiento de Imágenes
- **Eliminación de Fondo**: Elimina automáticamente el fondo usando rembg.
- **Cambio de Color de Fondo**: Cambia el color de fondo a cualquier color personalizado.
- **Filtros de Imagen**: Aplica filtros como desenfoque, nitidez, escala de grises, sepia, inversión y filtros temáticos.
- **Escalado de Imagen**: Mejora la resolución usando modelos EDSR y ESPCN.

## Instalación
El primer paso es la instalación del software base. Se requiere la instalación previa de las siguientes herramientas:
 - Python 3.12
 - Node.js 18+ y npm
 - CUDA 11.8 (opcional, para aceleración GPU)
Una vez instalados, se pueden verificar con los siguientes comandos en la consola:
```
python --version # Debe ser 3.12.x
node --version # Debe ser 18.x o superior
npm --version
git --version
nvidia-smi # Debe ser 11.8
```
En este punto, ya se puede comenzar con la instalación de los subsistemas. El orden no es relevante, aquí se comienza con el backend. Para ello, se accede al directorio y se crea un entorno virtual Python, El nombre dado en este ejemplo es `venv_artaichemy`. De esta manera, se pueden instalar todas las dependencias sin necesidad de hacerlo de forma global, es decir, en el equipo.
```cmd
# 1. Navegar al directorio backend
cd backend
# 2. Crear entorno virtual de Python
python -m venv venv_artaichemy
# 3. Activar entorno virtual
# Windows:
venv_artaichemy\Scripts\activate
```
Para instalar las dependencias, se proporciona un script setup.sh que automatiza el proceso. Cuenta con los comandos de Windows necesarios para la instalación completa. Se necesita Git Bash para poder ejecutarlo.
```bash
./setup.sh
```
En caso de querer ejecutar los tests, se pueden instalar las librerías definidas en el archivo de texto `requirements-test-txt`.
```cmd
pip install -r requirements-test.txt
```
El siguiente paso es configurar el frontend. Para ello, se navega al directorio y se instala mediante npm.
```cmd
cd frontend # Si se está en el backend por el paso anterior, hacer cd ../frontend
npm install
```
## Ejecución
Al igual que anteriormente, el orden de ejecución de los subsistemas no es relevante. Empezando por el backend, se navega al directorio, se activa el entorno virtual y se ejecuta `app.py`.
```cmd
cd backend # desde el directorio base
python app.py
```
Se mostrará una serie de mensajes informativos sobre el proceso de inicialización. El mensaje que determina que el backend está listo es el siguiente:
```cmd
cd frontend # desde el directorio base
ng serve
```
Cuando está inicializado, se muestra un mensaje como el siguiente, indicando que la aplicación está accesible en local desde el puerto 4200
```cmd
➜ Local: http://localhost:4200/
```
De esta manera, la aplicación ya se puede usar en su totalidad de manera local. Cabe aclarar que la configuración de ambos subsistemas es la de desarrollo y no la de producción. Para esta última, se dispone de la aplicación desplegada.

### Licencia y Créditos
- **Autor**: Iván Menéndez Mosegui (Universidad de Oviedo)
- Licenciado bajo la **Licencia MIT**.

### Citaciones

Aquí se citan los proyectos correspondientes a los modelos empleados:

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
