#!/usr/bin/env python3
"""
Syncs the Goodreads 'currently-reading' shelf into `_data/now.yml`.
- Zero third-party dependencies (Python 3 stdlib only).
- Updates only the `text:` field of the item marked `goodreads_sync: true` (or label starting with 'Reading').
- Never fails the build if Goodreads is unreachable or the shelf is empty.
"""

from __future__ import annotations

import html
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONFIG_PATH = ROOT / "_config.yml"
NOW_PATH = ROOT / "_data" / "now.yml"


def get_goodreads_user_id() -> str:
    if CONFIG_PATH.exists():
        text = CONFIG_PATH.read_text(encoding="utf-8")
        m = re.search(r'^\s*goodreads_user_id:\s*["\']?(\d+)["\']?', text, re.M)
        if m:
            return m.group(1)
    return "159512865"


def fetch_currently_reading(user_id: str) -> list[tuple[str, str]]:
    url = (
        f"https://www.goodreads.com/review/custom_widget/{user_id}.currently-reading"
        "?cover_position=left&cover_size=small&num_books=5&order=d"
        "&shelf=currently-reading&show_author=1&show_cover=0&show_rating=0"
        "&show_review=0&show_tags=0&show_title=1&sort=date_added&widget_bg_transparent="
    )
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (compatible; ngu25-site-sync/1.0)",
            "Accept": "*/*",
        },
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        raw = resp.read().decode("utf-8", errors="ignore")

    # Unescape Goodreads JS string literal escapes (\" and \/)
    cleaned = raw.replace(r"\/", "/").replace(r"\"", '"').replace(r"\n", "\n")

    books: list[tuple[str, str]] = []
    blocks = re.findall(
        r'<div class="gr_custom_each_container_[^"]*">(.*?)</div>\s*(?=<div class="gr_custom_each_container_|<br)',
        cleaned,
        re.S,
    )
    if not blocks:
        # Fallback: match title & author pairs directly
        titles = re.findall(r'<div class="gr_custom_title_[^"]*">\s*<a[^>]*>(.*?)</a>', cleaned, re.S)
        authors = re.findall(r'<div class="gr_custom_author_[^"]*">.*?<a[^>]*>(.*?)</a>', cleaned, re.S)
        for t, a in zip(titles, authors):
            title = html.unescape(re.sub(r"\s+", " ", t).strip())
            author = html.unescape(re.sub(r"\s+", " ", a).strip())
            if title:
                books.append((title, author))
        return books

    for block in blocks:
        tm = re.search(r'<div class="gr_custom_title_[^"]*">\s*<a[^>]*>(.*?)</a>', block, re.S)
        am = re.search(r'<div class="gr_custom_author_[^"]*">.*?<a[^>]*>(.*?)</a>', block, re.S)
        if tm:
            title = html.unescape(re.sub(r"\s+", " ", tm.group(1)).strip())
            author = html.unescape(re.sub(r"\s+", " ", am.group(1)).strip()) if am else ""
            if title:
                books.append((title, author))
    return books


def format_books_html(books: list[tuple[str, str]]) -> str:
    parts = []
    for title, author in books:
        safe_title = html.escape(title)
        safe_author = html.escape(author)
        if safe_author:
            parts.append(f"<strong>{safe_title}</strong> by {safe_author}")
        else:
            parts.append(f"<strong>{safe_title}</strong>")
    return " · ".join(parts)


def yaml_double_quote(value: str) -> str:
    escaped = value.replace("\\", "\\\\").replace('"', '\\"')
    return f'"{escaped}"'


def update_now_yml(formatted_html: str) -> bool:
    if not NOW_PATH.exists():
        print(f"Missing {NOW_PATH}", file=sys.stderr)
        return False

    lines = NOW_PATH.read_text(encoding="utf-8").splitlines()
    in_reading_item = False
    updated = False

    for idx, line in enumerate(lines):
        if re.match(r"^\s*-\s+label:", line):
            in_reading_item = "reading" in line.lower()
            continue
        if re.match(r"^\s*goodreads_sync:\s*true\b", line):
            in_reading_item = True
            continue
        if in_reading_item and re.match(r"^(\s*)text:\s*", line):
            indent = re.match(r"^(\s*)", line).group(1)
            new_line = f"{indent}text: {yaml_double_quote(formatted_html)}"
            if lines[idx] != new_line:
                lines[idx] = new_line
                updated = True
            break

    if updated:
        NOW_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return updated


def main() -> int:
    user_id = get_goodreads_user_id()
    try:
        books = fetch_currently_reading(user_id)
    except Exception as exc:
        print(f"[goodreads-sync] Skipping update (fetch failed): {exc}")
        return 0

    if not books:
        print("[goodreads-sync] No currently-reading books found; keeping existing _data/now.yml")
        return 0

    formatted = format_books_html(books)
    changed = update_now_yml(formatted)
    summary = ", ".join(f"{t} — {a}" for t, a in books)
    print(f"[goodreads-sync] Synced ({'updated' if changed else 'unchanged'}): {summary}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
