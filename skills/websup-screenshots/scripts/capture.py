"""Wrap the WebSup screenshot engine in an isolated capture batch."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from urllib.parse import urlsplit
from uuid import uuid4


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("task")
    parser.add_argument("url")
    parser.add_argument("--selector")
    parser.add_argument("--viewport", action="store_true")
    parser.add_argument("--open-click")
    parser.add_argument("--delay", type=int)
    parser.add_argument("--project", type=Path, default=Path.cwd())
    parser.add_argument("--node", default="C:/Users/ilyac/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe")
    parser.add_argument("--engine", type=Path, default=Path("T:/TL/aiagentskills_websup/bundles/dev/AI_codex/tools/screenshots/take.js"))
    parser.add_argument("--width", action="append", type=int, choices=[360,480,768,1024,1440,1920])
    args = parser.parse_args()
    if not re.fullmatch(r"WEBSITESUP-\d+", args.task):
        parser.error("Use the Jira key WEBSITESUP-<number>")
    if urlsplit(args.url).scheme not in ("http", "https") or not urlsplit(args.url).hostname:
        parser.error("Expected an HTTP(S) page URL")
    if (args.open_click or args.delay is not None) and not args.selector:
        parser.error("Popup controls require --selector")
    project = args.project.resolve(strict=True)
    if not project.is_dir():
        parser.error("Expected a project directory")
    ai = project / ".AI"
    cmd = [args.node, str(args.engine.resolve(strict=True)), args.task, args.url]
    overlays = ai / "overlays.txt"
    if overlays.is_file():
        for line in overlays.read_text(encoding="utf-8-sig").splitlines():
            selector = line.split(" #", 1)[0].strip()
            if selector and not selector.startswith("# "):
                cmd.extend(["--hide", selector])
    else:
        cmd.append("--auto-hide")
    animations = ai / "animations.txt"
    if animations.is_file():
        for line in animations.read_text(encoding="utf-8-sig").splitlines():
            if line.strip() and not line.lstrip().startswith("#"):
                cmd.extend(["--animate", line.strip()])
    if args.viewport:
        cmd.append("--viewport")
    if args.open_click:
        cmd.extend(["--open-click", args.open_click])
    if args.delay is not None:
        cmd.extend(["--delay", str(args.delay)])
    if args.selector:
        cmd.extend(["--", args.selector])
    env = os.environ.copy()
    modules = Path(args.node).resolve().parent.parent / "node_modules"
    if (modules / "playwright").is_dir():
        env["NODE_PATH"] = os.pathsep.join(filter(None, (env.get("NODE_PATH"), str(modules))))
    with tempfile.TemporaryDirectory(prefix="websup-shot-") as work:
        result = subprocess.run(cmd, cwd=work, env=env, stdout=subprocess.PIPE, encoding="utf-8")
        if not result.stdout.strip():
            return result.returncode or 1
        report = json.loads(result.stdout)
        output = ai / args.task / "screenshots" / uuid4().hex[:12]
        output.mkdir(parents=True, exist_ok=False)
        saved = []
        for item in report["produced"]:
            if not args.width or item["width"] in args.width:
                source = Path(item["file"]).resolve(strict=True)
                source.relative_to(Path(work).resolve())
                target = output / source.name
                shutil.copyfile(source, target)
                saved.append(dict(item, file=str(target)))
        errors = [item for item in report["failed"] if not args.width or item["width"] in args.width]
        batch = dict(report, outDir=str(output), produced=saved, failed=errors)
        manifest = output / "capture.json"
        manifest.write_text(json.dumps(batch, ensure_ascii=False, indent=2), encoding="utf-8")
        print(str(manifest))
        return 2 if errors or not saved else 0


if __name__ == "__main__":
    sys.exit(main())
