"""
Ejecutar pruebas pytest para la aplicación Flask.
"""
import os
import pytest

# Set the TESTING environment variable to True
os.environ['TESTING'] = 'true'

pytest.main(['-v', 'tests/test_app.py'])
