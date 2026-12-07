#!/usr/bin/env python3
"""Verifica todos os links <a href> internos nos HTMLs compilados em site/."""

from __future__ import annotations

import re
import sys
import urllib.parse
from html.parser import HTMLParser
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
SITE_DIR = BASE_DIR / "site"


class LinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.hrefs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag in ("a", "script", "link"):
            d = dict(attrs)
            val = d.get("href") or d.get("src")
            if val and tag == "a":
                self.hrefs.append(val)


def get_base_path() -> str:
    """Return normalized subpath from site_url in mkdocs.yml, or empty string."""
    mkdocs_yml = BASE_DIR / "mkdocs.yml"
    if not mkdocs_yml.is_file():
        return ""
    text = mkdocs_yml.read_text(encoding="utf-8", errors="replace")
    m = re.search(r"^\s*site_url:\s*['\"]?([^'\"\s#]+)['\"]?", text, re.M)
    if not m:
        return ""
    return urllib.parse.urlparse(m.group(1)).path.rstrip("/")


def main() -> int:
    if not SITE_DIR.exists():
        print("ERRO: diretorio site/ nao existe.")
        return 1

    base_path = get_base_path()
    html_files = sorted(SITE_DIR.rglob("*.html"))
    broken: list[str] = []
    checked = 0

    for html_path in html_files:
        parser = LinkParser()
        parser.feed(html_path.read_text(encoding="utf-8", errors="replace"))
        for raw_href in parser.hrefs:
            href = raw_href.strip()
            if (
                not href
                or href.startswith("#")
                or href.startswith("http://")
                or href.startswith("https://")
                or href.startswith("mailto:")
                or href.startswith("tel:")
                or href.startswith("javascript:")
            ):
                continue

            # Remover query e anchor
            path_part = href.split("#", 1)[0].split("?", 1)[0]
            if not path_part:
                continue

            path_part = urllib.parse.unquote(path_part)
            checked += 1
            if path_part.startswith("/"):
                if base_path and (
                    path_part == base_path or path_part.startswith(base_path + "/")
                ):
                    rel_part = path_part[len(base_path) :].lstrip("/") or "index.html"
                else:
                    rel_part = path_part.lstrip("/") or "index.html"
                target = (SITE_DIR / rel_part).resolve()
            else:
                target = (html_path.parent / path_part).resolve()

            # Garantir que esta dentro de SITE_DIR e existe como arquivo
            try:
                target.relative_to(SITE_DIR.resolve())
            except ValueError:
                broken.append(f"{html_path.relative_to(SITE_DIR)} -> {raw_href} (fora de site/)")
                continue

            if not target.is_file():
                broken.append(f"{html_path.relative_to(SITE_DIR)} -> {raw_href} (nao encontrado: {target})")

    print(f"HTMLs verificados: {len(html_files)} | Links internos checados: {checked}")
    if broken:
        print(f"LINKS QUEBRADOS: {len(broken)}")
        for b in broken[:40]:
            print(" ", b)
        return 1

    print("LINKS OK: 0 links quebrados.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
