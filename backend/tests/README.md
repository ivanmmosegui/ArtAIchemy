# Pruebas de la Aplicación Flask

Este directorio contiene pruebas unitarias para la aplicación Flask en `app.py` utilizando pytest y las utilidades de prueba de Flask.

## Estructura de las Pruebas

- `conftest.py`: Contiene fixtures que automáticamente simulan los modelos de IA para evitar cargarlos durante las pruebas
- `test_app.py`: Pruebas para los endpoints de la aplicación Flask utilizando fixtures de pytest

## Características Principales

- Sin dependencia de `unittest.mock.patch` - usando fixtures puros de pytest en su lugar
- Las pruebas están organizadas por funcionalidad de endpoint de API
- Los fixtures simulados son reutilizables en todas las pruebas
- Código de prueba más limpio y mantenible

## Requisitos Previos

Asegúrate de tener pytest instalado:

```bash
pip install pytest
```

## Ejecutando las Pruebas

Puedes ejecutar las pruebas de varias maneras:

### Opción 1: Usando el script run_tests.py

```bash
cd c:\Users\ivanc\Desktop\UNIOVI\QuintoCurso\TFG\ArtAlchemy\uniovi-artaichemy\backend
python run_tests.py
```

### Opción 2: Usando pytest directamente

```bash
cd c:\Users\ivanc\Desktop\UNIOVI\QuintoCurso\TFG\ArtAlchemy\uniovi-artaichemy\backend
python -m pytest tests/test_app.py -v
```

### Opción 3: Ejecutando pruebas específicas

```bash
python -m pytest tests/test_app.py::test_get_data -v
```

## Estrategia de Simulación

En lugar de usar decoradores `unittest.mock.patch`, este conjunto de pruebas utiliza fixtures de pytest para inyectar simulaciones. Los beneficios incluyen:

- Mejor legibilidad
- Sin problemas de anidamiento con múltiples parches
- Inyección de dependencias más explícita
- Más fácil de mantener y extender

## Organización de las Pruebas

Las pruebas están organizadas por funcionalidad de endpoint de API:
- Pruebas del endpoint de datos básicos
- Pruebas de API de eliminación de fondo
- Pruebas de API de Transferencia de Estilo Neural
- Pruebas de API de generación de stickers
- Pruebas de API de generación de estereoscopía
- Pruebas de API de animación de retratos