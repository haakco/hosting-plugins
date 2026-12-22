"""Build the OpenAI upload zip: the shared plugin plus the logo.

The Claude directory refuses a bundle whose files name an image, so the logo and
its manifest fields live outside plugins/haakco-hosting and are added here.

Claude's files are left out. OpenAI derives its own .mcp.json from mcp.json, and
refuses to publish a bundle that also carries Claude's, which names another URL.
"""

import argparse
import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLUGIN = ROOT / "plugins" / "haakco-hosting"
LOGO = ROOT / "openai" / "icon.png"
LOGO_PATH = "assets/icon.png"
CLAUDE_ONLY = {".claude-plugin", ".mcp.json"}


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
            if path.is_dir() or name.parts[0] in CLAUDE_ONLY or path.name == ".DS_Store":
                continue
            if name.as_posix() != "plugin.json":
                bundle.write(path, name.as_posix())
        bundle.writestr("plugin.json", json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")
        bundle.write(LOGO, LOGO_PATH)
    print(f"{output}: {manifest['name']} {manifest['version']}")


if __name__ == "__main__":
    main()
