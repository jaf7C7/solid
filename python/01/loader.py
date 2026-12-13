import configparser
import json
import tomllib
from pathlib import Path


def load_config(path: Path) -> dict:
    """Reads a configuration file into a dictionary, based on its extension."""
    text = path.read_text(encoding="utf-8")
    suffix = path.suffix.lower()

    if suffix == ".json":
        return json.loads(text)
    elif suffix == ".toml":
        return tomllib.loads(text)
    elif suffix in (".ini", ".cfg"):
        parser = configparser.ConfigParser()
        parser.read_string(text)
        return {section: dict(parser[section]) for section in parser.sections()}
    elif suffix == ".env":
        values = {}
        for line in text.splitlines():
            line = line.strip()
            if line and not line.startswith("#"):
                key, _, value = line.partition("=")
                values[key.strip()] = value.strip().strip('"')
        return values
    raise ValueError(f"unsupported config format: {suffix}")


def merge(*configs: dict) -> dict:
    """Merges configs left to right; later values win, nested dicts merge."""
    merged: dict = {}
    for config in configs:
        for key, value in config.items():
            if isinstance(value, dict) and isinstance(merged.get(key), dict):
                merged[key] = merge(merged[key], value)
            else:
                merged[key] = value
    return merged
