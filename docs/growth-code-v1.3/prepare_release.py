#!/usr/bin/env python3
"""Build and validate the approved local production output; never deploy remotely."""
import argparse
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--output", default="dist")
args = parser.parse_args()
out = (ROOT / args.output).resolve()
subprocess.run([sys.executable, str(ROOT / "build.py"), "--production", "--output", str(out)], cwd=ROOT, check=True)
subprocess.run([sys.executable, str(ROOT / "tests/validate.py"), str(out), "--production"], cwd=ROOT, check=True)
subprocess.run([sys.executable, str(ROOT / "tests/validate_contacts.py"), str(out)], cwd=ROOT, check=True)
print(f"Validated release: {out}. Integrate into the existing hosting workflow; no remote deployment performed.")
