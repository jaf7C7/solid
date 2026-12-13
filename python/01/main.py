import json
import tempfile
from pathlib import Path

from loader import load_config, merge

FILES = {
    "defaults.json": '{"server": {"port": 8080, "workers": 2}, "debug": false}',
    "site.toml": '[server]\nworkers = 8\n\n[database]\nurl = "postgres://db/shop"\n',
    "legacy.ini": "[mail]\nhost = smtp.example.com\nport = 587\n",
    "local.env": '# overrides for my laptop\nDEBUG="true"\nLOG_LEVEL=debug\n',
    "k8s.yaml": "server:\n  port: 80\n",
}

with tempfile.TemporaryDirectory() as tmp:
    configs = []
    for name, content in FILES.items():
        path = Path(tmp) / name
        path.write_text(content, encoding="utf-8")
        try:
            configs.append(load_config(path))
            print(f"loaded {name}")
        except ValueError as e:
            print(f"error loading {name}: {e}")

    print(json.dumps(merge(*configs), indent=2, sort_keys=True))
