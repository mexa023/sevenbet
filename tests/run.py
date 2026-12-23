# Chrome sinovlari. Hammasi: python tests/run.py · Tanlab: python tests/run.py games i18n
import subprocess
import sys
from pathlib import Path

SUITES = ['routes', 'navigation', 'games', 'account', 'tickets', 'regression', 'i18n']
root = Path(__file__).resolve().parents[1]
artifacts = root / 'build' / 'screenshots'
artifacts.mkdir(parents=True, exist_ok=True)
chosen = sys.argv[1:] or SUITES
unknown = [name for name in chosen if name not in SUITES]
if unknown:
    sys.exit('Noma’lum sinov: ' + ', '.join(unknown) + ' · Mavjud: ' + ', '.join(SUITES))
for name in chosen:
    print('Testing', name, flush=True)
    subprocess.run([sys.executable, root / 'tests' / (name + '.py')], cwd=artifacts, check=True)
