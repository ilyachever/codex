"""Upload reviewed PNGs via ShareX and read only their matching history entries."""
import argparse
import json
from pathlib import Path
import sqlite3
import subprocess
import sys
import time
from urllib.parse import urlsplit


def completed_url(db, path, host):
    rows = db.execute(
        "SELECT ShortenedURL, URL FROM History WHERE FilePath = ? COLLATE NOCASE ORDER BY Id DESC",
        (str(path),),
    )
    for row in rows:
        for value in row:
            if value:
                parsed = urlsplit(value.strip())
                if parsed.scheme in ("https", "http") and parsed.hostname == host:
                    return value.strip()
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--history", required=True, type=Path)
    parser.add_argument("--sharex", type=Path, default=Path("C:/Program Files/ShareX/ShareX.exe"))
    parser.add_argument("--host", default="screenshort.ru", help="Configured corporate short-link host")
    parser.add_argument("files", nargs="+", type=Path)
    args = parser.parse_args()
    files = list(dict.fromkeys(p.resolve(strict=True) for p in args.files))
    if any(p.suffix.lower() != ".png" or not p.is_file() for p in files):
        parser.error("Expected an explicit list of PNG files")
    if len({p.parent for p in files}) != 1:
        parser.error("Select PNGs from one capture batch")
    args.sharex.resolve(strict=True)
    history = args.history.resolve(strict=True)
    results = {}
    failed = []
    with sqlite3.connect(history.as_uri() + "?mode=ro", uri=True, timeout=4) as db:
        for path in files:
            # Capture batches use unique immutable paths; re-use an existing matching upload on retry.
            url = completed_url(db, path, args.host)
            if not url:
                subprocess.Popen([str(args.sharex), "-silent", str(path)])
                deadline = time.monotonic() + 35
                while time.monotonic() < deadline and not url:
                    time.sleep(0.5)
                    url = completed_url(db, path, args.host)
            if url:
                results[path.name] = url
            else:
                failed.append(path.name)
                break  # Other uploads can wait until the local history or host is checked.
    print(json.dumps({"urls": results, "unconfirmed": failed,
                      "pending": [p.name for p in files if p.name not in results and p.name not in failed]},
                     ensure_ascii=False))
    return int(bool(failed))


if __name__ == "__main__":
    sys.exit(main())
