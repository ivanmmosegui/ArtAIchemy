import os
import pytest

# Poner TESTING a true
os.environ['TESTING'] = 'true'

exitcode = pytest.main([
    '-v', 
    'tests/test_app.py',
    '--cov=app', 
    '--cov=options',
    '--cov-report=term-missing',
    '--cov-report=html:tests/coverage_html'
])