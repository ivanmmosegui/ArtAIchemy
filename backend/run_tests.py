import os
import pytest

# Poner TESTING a true
os.environ['TESTING'] = 'true'

pytest.main(['-v', 'tests/test_app.py'])
