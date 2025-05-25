import pytest

exitcode = pytest.main([
    '-v', 
    'tests/test_app.py',
    '--cov=app', 
    '--cov=options',
    '--cov-report=term-missing',
    '--cov-report=html:tests/coverage_html'
])