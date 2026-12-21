"""Đưa bản build đã kiểm thử vào thư mục staging riêng và kiểm tra qua HTTP."""
import argparse
from functools import partial
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import copytree
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.request import urlopen


class AssetParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "script" and attrs.get("type") == "module":
            self.urls.append(attrs["src"])
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.urls.append(attrs["href"])


def stage_frontend(source, serve):
    with TemporaryDirectory(prefix="medibook_stage_") as folder:
        stage = Path(folder) / "site"
        copytree(source, stage)
        handler = partial(SimpleHTTPRequestHandler, directory=str(stage))
        with ThreadingHTTPServer(("127.0.0.1", 4173 if serve else 0), handler) as server:
            thread = Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                base = f"http://127.0.0.1:{server.server_port}"
                parser = AssetParser()
                parser.feed((stage / "index.html").read_text(encoding="utf-8"))
                if not any(url.endswith(".js") for url in parser.urls):
                    raise ValueError("Bản build thiếu JavaScript")
                for path in ["/index.html", *parser.urls]:
                    if not path.startswith("/") or path.startswith("//"):
                        raise ValueError("Tài nguyên staging phải dùng đường dẫn nội bộ")
                    with urlopen(base + path, timeout=10) as response:
                        if response.read() != (stage / path.lstrip("/")).read_bytes():
                            raise ValueError(f"Sai nội dung artifact tại {path}")
                print(f"STAGING PASS · HTTP {base} · {1 + len(parser.urls)} tệp đúng nội dung", flush=True)
                if serve:
                    print("Nhấn Ctrl+C để dừng staging.", flush=True)
                    thread.join()
            except KeyboardInterrupt:
                pass
            finally:
                server.shutdown()


if __name__ == "__main__":
    args = argparse.ArgumentParser()
    args.add_argument("source", type=Path)
    args.add_argument("--serve", action="store_true")
    options = args.parse_args()
    stage_frontend(options.source, options.serve)
