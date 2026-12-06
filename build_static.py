import shutil
from pathlib import Path

ROOT = Path(__file__).parent
DIST = ROOT / "dist"


def build():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True)

    shutil.copy2(ROOT / "templates" / "index.html", DIST / "index.html")
    shutil.copytree(ROOT / "static", DIST / "static")
    (DIST / ".nojekyll").write_text("", encoding="utf-8")

    print(f"Static build complete -> {DIST}")


if __name__ == "__main__":
    build()
