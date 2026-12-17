"""Stage only the static site and its public media in a new directory."""
from pathlib import Path
import json
import shutil
import sys

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1])
shutil.copytree(root / "site", out)
media = []
for folder in ("media/clips", "memes/community", "assets"):
    for path in sorted((root / folder).iterdir()):
        if path.suffix in (".jpg", ".png", ".gif", ".mp4"):
            shutil.copyfile(path, out / path.name)
            media.append(path.name)
quotes = json.loads((root / "memes/quotes.json").read_text())
(out / "data.js").write_text(f"const files={json.dumps(media)}, quotes={json.dumps(quotes, ensure_ascii=False)};")
