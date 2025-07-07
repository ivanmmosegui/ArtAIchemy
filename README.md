# ArtAlchemy 🎨✨

Una aplicación web de procesamiento de imágenes con inteligencia artificial que ofrece múltiples herramientas de manipulación y edición de imágenes usando modelos de deep learning de última generación.

## 🌟 Características

### 🖼️ Procesamiento de Imágenes
- **Eliminación de Fondo**: Elimina automáticamente el fondo de las imágenes usando rembg
- **Cambio de Color de Fondo**: Cambia el color de fondo a cualquier color personalizado
- **Filtros de Imagen**: Aplica diversos filtros como desenfoque, nitidez, escala de grises, sepia, inversión y filtros de color temáticos
- **Escalado de Imagen**: Mejora la resolución de imágenes usando modelos EDSR y ESPCN

### 🎭 Generación de Contenido con IA
- **Transferencia de Estilo Neural (NST)**: Aplica el estilo artístico de una imagen a otra usando TensorFlow
- **Generación de Stickers**: Crea stickers automáticamente usando SAM2 (Segment Anything Model 2) para segmentación inteligente
- **Animación de Retratos**: Anima retratos usando LivePortrait para crear videos realistas

### 📸 Estereoscopía
- **Side-by-Side**: Crea imágenes estereoscópicas lado a lado con múltiples modos de visualización
- **Anaglifos**: Genera imágenes 3D con filtros de color rojo-cian
- **GIFs Wiggle**: Produce animaciones estereoscópicas que crean efecto 3D

## 🏗️ Arquitectura

### Backend (Python/Flask)
- **Framework**: Flask con CORS habilitado
- **Modelos de IA**: 
  - SAM2 para segmentación
  - LivePortrait para animación
  - TensorFlow para NST
  - OpenCV para procesamiento de imágenes
- **Gestión de Assets**: Codificación/decodificación Base64 para transferencia de imágenes
- **Modo de Pruebas**: Implementaciones mock para desarrollo y testing

### Frontend (Angular)
- **Framework**: Angular con TypeScript
- **Estilos**: Tailwind CSS
- **Testing**: Playwright para pruebas E2E
- **Build**: Optimizado para producción

## 🚀 Instalación y Configuración

### Prerrequisitos
- Python 3.11+
- Node.js 20+
- Git

### Configuración del Backend

```bash
cd backend

# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# En Windows:
venv\Scripts\activate
# En Linux/Mac:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Configurar modelos (opcional para desarrollo)
bash setup.sh

# Ejecutar en modo desarrollo
python app.py
```

### Configuración del Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm start

# Construir para producción
npm run build
```

## 🔧 Configuración de Entorno

### Variables de Entorno

```bash
# Backend
TESTING=false          # Habilitar modo de pruebas
PORT=5000             # Puerto del servidor
REFDIR=/path/to/root  # Directorio de referencia para modelos

# Para despliegue
RENDER_DEPLOY_HOOK=your_render_hook_url
NETLIFY_SITE_ID=your_netlify_site_id
NETLIFY_AUTH_TOKEN=your_netlify_token
```

## 🧪 Testing

### Backend
```bash
cd backend
pytest --cov=. tests/
```

### Frontend
```bash
cd frontend
npm test
```

### Pruebas E2E
```bash
cd frontend
npx playwright test
```

### Pruebas de Carga
```bash
cd backend
# Instalar Locust
pip install locust
# Ejecutar pruebas de carga
locust -f tests/locustfile.py
```

## 📦 Despliegue

### Producción
- **Backend**: Desplegado en Render con configuración automática
- **Frontend**: Desplegado en Netlify con CI/CD
- **CI/CD**: GitLab CI/CD con pipelines automatizados
```

## 🛠️ Desarrollo

### Estructura del Proyecto
```
├── backend/                 # API Flask
│   ├── options/            # Módulos de procesamiento
│   │   ├── bg_editor.py    # Edición de fondo
│   │   ├── filters.py      # Filtros de imagen
│   │   ├── nst.py          # Transferencia de estilo
│   │   ├── stickers.py     # Generación de stickers
│   │   ├── stereo.py       # Estereoscopía
│   │   └── upscaling.py    # Escalado de imagen
│   ├── tests/              # Pruebas unitarias y E2E
│   └── app.py              # Aplicación principal
├── frontend/               # Aplicación Angular
│   ├── src/                # Código fuente
│   ├── e2e/                # Pruebas E2E
│   └── public/             # Assets estáticos
└── .gitlab-ci.yml          # Configuración CI/CD
```

### APIs Disponibles

#### Endpoints Principales
- `POST /api/bg_remove` - Eliminar fondo
- `POST /api/set_bg_color` - Cambiar color de fondo
- `POST /api/filter` - Aplicar filtros
- `POST /api/ups` - Escalar imagen
- `POST /api/nst` - Transferencia de estilo neural
- `POST /api/stickers` - Generar stickers
- `POST /api/stereoscopy` - Crear estereoscopía
- `POST /api/portrait_animation` - Animar retrato

#### Endpoints de Estado
- `GET /` - Verificación de salud
- `GET /health` - Estado detallado del servicio

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -am 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

### Guías de Desarrollo
- Usa TypeScript para el frontend
- Sigue PEP 8 para el código Python
- Escribe pruebas para nuevas características
- Documenta las funciones en español
- Mantén los commits descriptivos

## 📋 Dependencias Principales

### Backend
- Flask - Framework web
- SAM2 - Segmentación de imágenes
- LivePortrait - Animación de retratos
- TensorFlow - Machine learning
- OpenCV - Procesamiento de imágenes
- Pillow - Manipulación de imágenes
- rembg - Eliminación de fondo

### Frontend
- Angular - Framework frontend
- TypeScript - Lenguaje principal
- Tailwind CSS - Framework CSS
- Playwright - Testing E2E

## 🐛 Solución de Problemas

### Problemas Comunes

**Error de modelos no encontrados:**
```bash
cd backend
bash setup.sh  # Descarga modelos necesarios
```

**Error de CORS:**
- Verificar configuración CORS en `app.py`
- Asegurar que el frontend esté ejecutándose en el puerto correcto

**Error de memoria:**
- Usar modo CPU para modelos grandes: `device="cpu"`
- Reducir tamaño de imágenes de entrada

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Autor

- **Iván Menéndez Mosegui** - Universidad de Oviedo

## 🙏 Agradecimientos

- Meta por SAM2
- KwaiVGI por LivePortrait
- TensorFlow team por los modelos NST
- Comunidad open source por las librerías utilizadas

### 📚 Citaciones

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
