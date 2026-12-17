from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import shutil
import subprocess
import sys
import json

here = Path(__file__).resolve().parent
phase_two = Path(sys.argv[1]).resolve()
output = Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else here / "dist"
output.mkdir(parents=True, exist_ok=True)

subprocess.run(["node", str(here / "migrate.cjs"), str(phase_two)], check=True)
shutil.copyfile(phase_two / "editorial.css", here / "chacha-project" / "phase-two.css")

packages = []
for name in ("chacha-core", "chacha-project"):
    folder = here / name
    package = output / (name + ".zip")
    with ZipFile(package, "w", ZIP_DEFLATED, compresslevel=9) as archive:
        for file in sorted(folder.rglob("*")):
            if file.is_file():
                archive.write(file, file.relative_to(here).as_posix())
    packages.append(package)

bundle = output / "chacha-playground.zip"
with ZipFile(bundle, "w", ZIP_DEFLATED, compresslevel=9) as archive:
    archive.write(here / "blueprint.json", "blueprint.json")
    for package in packages:
        archive.write(package, package.name)

for package in (*packages, bundle):
    with ZipFile(package) as archive:
        invalid = archive.testzip()
        if invalid:
            raise ValueError(f"{package.name}: invalid archive entry {invalid}")
    print(f"{package.name} ({package.stat().st_size:,} bytes)")

if "--verify" in sys.argv[3:]:
    blueprint = json.loads((here / "blueprint.json").read_text(encoding="utf-8"))
    blueprint["steps"].append({
        "step": "runPHP",
        "code": (here / "verify.php").read_text(encoding="utf-8"),
    })
    with ZipFile(output / "chacha-verification.zip", "w", ZIP_DEFLATED, compresslevel=9) as archive:
        archive.writestr("blueprint.json", json.dumps(blueprint))
        for package in packages:
            archive.write(package, package.name)
