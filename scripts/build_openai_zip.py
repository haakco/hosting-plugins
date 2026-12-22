"""Build the OpenAI upload zip: the shared plugin plus the logo.

The Claude directory refuses a bundle whose files name an image, so the logo and
its manifest fields live outside plugins/haakco-hosting and are added here.

Only OpenAI's own files go in. The shared folder also holds Claude's README and
.mcp.json, which describe Claude and name another server URL.
"""

import argparse
import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLUGIN = ROOT / "plugins" / "haakco-hosting"
LOGO = ROOT / "openai" / "icon.png"
LOGO_PATH = "assets/icon.png"
OPENAI_FILES = {"mcp.json", "skills"}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="zip file to write")
    output = parser.parse_args().output

    manifest = json.loads((PLUGIN / "plugin.json").read_text())
    interface = manifest["extensions"]["com.openai"]["interface"]
    interface["composerIcon"] = interface["logo"] = f"./{LOGO_PATH}"

    with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as bundle:
        for path in sorted(PLUGIN.rglob("*")):
            name = path.relative_to(PLUGIN)
            if path.is_file() and name.parts[0] in OPENAI_FILES and path.name != ".DS_Store":
                bundle.write(path, name.as_posix())
        bundle.writestr("plugin.json", json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")
        bundle.write(LOGO, LOGO_PATH)
    print(f"{output}: {manifest['name']} {manifest['version']}")


if __name__ == "__main__":
    main()
