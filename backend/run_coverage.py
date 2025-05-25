import os
import pytest

# Set the TESTING environment variable to True
os.environ['TESTING'] = 'true'

exitcode = pytest.main([
    '-v', 
    'tests/test_app.py',
    '--cov=app', 
    '--cov=options',
    '--cov-report=term-missing',
    '--cov-report=html:tests/coverage_html'
])