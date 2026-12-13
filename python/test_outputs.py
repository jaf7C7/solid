"""Golden-output tests for every exercise.

Each test runs an exercise's main.py and compares what it prints with
testdata/output.golden in the exercise's directory.

    python -m unittest                      # every exercise
    python -m unittest -k 07                # one exercise
    UPDATE_GOLDEN=1 python -m unittest -k 07  # accept the current output
"""

import os
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
TEMP_PATH = re.compile(re.escape(os.path.realpath(tempfile.gettempdir())) + r"/[^/\s\"']+")


def run_main(directory: Path) -> str:
    """Runs main.py with a minimal, fixed environment and returns its output."""
    env = {
        "PATH": os.environ.get("PATH", ""),
        "TZ": "UTC",
        "LANG": "C.UTF-8",
        "PYTHONIOENCODING": "utf-8",
        "PYTHONHASHSEED": "0",
        "PYTHONDONTWRITEBYTECODE": "1",
    }
    result = subprocess.run(
        [sys.executable, "main.py"],
        cwd=directory,
        env=env,
        capture_output=True,
        text=True,
        encoding="utf-8",
        timeout=60,
    )
    out = TEMP_PATH.sub("$TMP", result.stdout)
    if result.returncode != 0:
        out += f"[exit code {result.returncode}]\n"
    return out


class OutputTest(unittest.TestCase):
    maxDiff = None

    def check(self, directory: Path) -> None:
        actual = run_main(directory)
        golden = directory / "testdata" / "output.golden"
        if os.environ.get("UPDATE_GOLDEN"):
            golden.parent.mkdir(exist_ok=True)
            golden.write_text(actual, encoding="utf-8")
            return
        if not golden.exists():
            self.fail(f"no golden file at {golden} (run with UPDATE_GOLDEN=1 to create it)")
        self.assertEqual(golden.read_text(encoding="utf-8"), actual)


def _add_test(directory: Path) -> None:
    def test(self: OutputTest) -> None:
        self.check(directory)

    setattr(OutputTest, f"test_{directory.name}", test)


for _directory in sorted(HERE.iterdir()):
    if (_directory / "main.py").exists():
        _add_test(_directory)


if __name__ == "__main__":
    unittest.main()
