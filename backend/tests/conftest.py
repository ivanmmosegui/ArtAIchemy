import pytest
import sys
import os
from unittest.mock import MagicMock

# Set the TESTING environment variable to True before importing any modules
os.environ['TESTING'] = 'true'

# Ajustar la ruta de importación para acceder a app.py desde el directorio backend
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

# Note: We don't need to mock AI models anymore since the app.py now has
# conditional imports based on the TESTING environment variable.
# This fixture is kept for backward compatibility and in case we need
# to override the mocks provided by app.py in specific tests.
@pytest.fixture(autouse=True)
def mock_ai_models(monkeypatch):
    """
    This fixture is now mainly a placeholder as mocking is handled by the TESTING
    environment variable in app.py. It's kept for backward compatibility and
    for potential future needs to override specific mocks.
    """
    pass
