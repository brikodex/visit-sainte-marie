#!/usr/bin/env python3
"""Import the reviewed local catalogue into Supabase and upload authorized local photos.

Required environment variables:
  NEXT_PUBLIC_SUPABASE_URL
  SUPABASE_SECRET_KEY

This one-time migration deliberately preserves review states. It does not publish
records marked for review and does not upload images without authorized rights.
"""

from __future__ import annotations

import json
import mimetypes
import os
import sys
import uuid
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
CATALOG_PATH = ROOT / "data" / "catalog.json"
BUCKET = "visitor-media"
ID_NAMESPACE = uuid.UUID("b70905df-2779-43ac-a6ca-79636235954b")


def stable_id(value: str) -> str:
    return str(uuid.uuid5(ID_NAMESPACE, value))


def api_request(base: str, secret: str, path: str, method: str = "GET", body: object | None = None, content_type: str = "application/json", extra_headers: dict[str, str] | None = None) -> object:
    payload = body if isinstance(body, bytes) else (json.dumps(body, ensure_ascii=True).encode("utf-8") if body is not None else None)
    headers = {"apikey": secret, "Authorization": f"Bearer {secret}", "Accept": "application/json"}
    if payload is not None:
        headers["Content-Type"] = content_type
    if extra_headers:
        headers.update(extra_headers)
    request = Request(f"{base.rstrip('/')}/{path.lstrip('/')}", data=payload, headers=headers, method=method)
    try:
        with urlopen(request, timeout=45) as response:
            data = response.read()
            if not data:
                return None
            return json.loads(data.decode("utf-8"))
    except HTTPError as error:
        detail = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Supabase returned HTTP {error.code} for {path}: {detail}") from error
    except URLError as error:
        raise RuntimeError(f"Could not reach Supabase for {path}: {error.reason}") from error


def upsert(base: str, secret: str, table: str, on_conflict: str, records: list[dict[str, object]]) -> None:
    if not records:
        return
    query = urlencode({"on_conflict": on_conflict})
    api_request(base, secret, f"rest/v1/{table}?{query}", "POST", records, extra_headers={"Prefer": "resolution=merge-duplicates,return=minimal"})


def main() -> int:
    base = os.environ.get("NEXT_PUBLIC_SUPABASE_URL", "").strip()
    secret = os.environ.get("SUPABASE_SECRET_KEY", "").strip()
    if not base or not secret:
        print("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY before importing.", file=sys.stderr)
        return 2
    if not CATALOG_PATH.is_file():
        print(f"Catalogue not found: {CATALOG_PATH}", file=sys.stderr)
        return 2

    records = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    if not isinstance(records, list):
        print("The catalogue must contain a JSON list.", file=sys.stderr)
        return 2

    menus = [
        ("fr", "A visiter", "/lieux"), ("fr", "A faire", "/experiences"), ("fr", "Ou dormir", "/hebergements"),
        ("fr", "Ou manger", "/restaurants"), ("fr", "Infos pratiques", "/informations-pratiques"),
        ("en", "Places to visit", "/lieux"), ("en", "Things to do", "/experiences"), ("en", "Where to stay", "/hebergements"),
        ("en", "Where to eat", "/restaurants"), ("en", "Practical information", "/informations-pratiques"),
    ]
    navigation = [{"id": stable_id(f"menu:{locale}:{href}"), "locale": locale, "label": label, "href": href, "sort_order": order, "enabled": True} for order, (locale, label, href) in enumerate(menus)]
    upsert(base, secret, "navigation_items", "id", navigation)

    sections = [
        {"id": stable_id("section:hero"), "slug": "hero", "enabled": True, "sort_order": 0, "settings": {}},
        {"id": stable_id("section:top-destinations"), "slug": "top-destinations", "enabled": True, "sort_order": 10, "settings": {}},
        {"id": stable_id("section:featured-experiences"), "slug": "featured-experiences", "enabled": True, "sort_order": 20, "settings": {}},
    ]
    upsert(base, secret, "homepage_sections", "slug", sections)
    upsert(base, secret, "site_settings", "key", [{"key": "public_site", "value": {"name": "Visit Sainte-Marie"}}])

    imported = 0
    photos = 0
    for entry in records:
        source = entry.get("source") or {}
        verification = entry.get("verification") or {}
        source_url = source.get("sourceUrl") or (entry.get("media") or {}).get("sourceUrl") or ""
        if not source_url:
            print(f"Skip {entry.get('slug', 'unknown')}: no source URL.", file=sys.stderr)
            continue
        state = entry.get("status")
        reviewed = state == "published" and verification.get("status") == "verified"
        status = "published" if reviewed else "in_review"
        content_id = stable_id(f"content:{entry['slug']}")
        location = entry.get("location") or {}
        contact = entry.get("contact") or {}
        details = entry.get("information") or {}
        content = {
            "id": content_id, "slug": entry["slug"], "type": entry["type"], "category_slug": entry.get("category"),
            "status": status, "featured": bool(entry.get("featured")), "zone": location.get("zone") or None,
            "address": location.get("address") or None, "latitude": location.get("latitude"), "longitude": location.get("longitude"),
            "contact": contact, "details": details, "updated_at": "now()",
        }
        content.pop("updated_at")
        upsert(base, secret, "tourist_contents", "slug", [content])

        translations = []
        for locale in ("fr", "en"):
            name = (entry.get("name") or {}).get(locale) or ""
            description = (entry.get("description") or {}).get(locale) or ""
            if not name:
                continue
            translations.append({
                "id": stable_id(f"translation:{entry['slug']}:{locale}"), "content_id": content_id, "locale": locale,
                "name": name, "summary": description, "description_html": "", "translation_status": "approved" if reviewed else "draft",
            })
        upsert(base, secret, "content_translations", "content_id,locale", translations)

        source_id = stable_id(f"source:{entry['slug']}:{source_url}")
        api_request(base, secret, f"rest/v1/content_sources?content_id=eq.{quote(content_id)}", "DELETE", extra_headers={"Prefer": "return=minimal"})
        api_request(base, secret, "rest/v1/content_sources", "POST", [{"id": source_id, "content_id": content_id, "source_url": source_url, "collected_at": source.get("collectedAt") or None}])

        media = entry.get("media") or {}
        cover = str(media.get("cover") or "")
        local_file = ROOT / "public" / cover.lstrip("/").replace("/", os.sep)
        authorized = verification.get("imageRightsStatus") == "authorized"
        if not cover or not authorized or not local_file.is_file():
            imported += 1
            continue
        storage_path = f"migration/{entry['slug']}/{local_file.name}"
        mime_type = mimetypes.guess_type(local_file.name)[0] or "application/octet-stream"
        api_request(base, secret, f"storage/v1/object/{BUCKET}/{quote(storage_path, safe='/')}", "POST", local_file.read_bytes(), mime_type, {"x-upsert": "true", "cache-control": "31536000"})
        media_id = stable_id(f"media:{entry['slug']}:{storage_path}")
        alt_value = media.get("alt") or entry.get("name", {}).get("fr", "")
        asset = {"id": media_id, "storage_path": storage_path, "file_name": local_file.name, "mime_type": mime_type, "file_size": local_file.stat().st_size, "alt_fr": alt_value, "alt_en": entry.get("name", {}).get("en", ""), "credit": media.get("credit") or None, "source_url": media.get("sourceUrl") or source_url, "rights_status": "authorized", "status": "published" if reviewed else "draft"}
        upsert(base, secret, "media_assets", "storage_path", [asset])
        if reviewed:
            api_request(base, secret, f"rest/v1/content_media?on_conflict=content_id,media_id,role", "POST", [{"content_id": content_id, "media_id": media_id, "role": "cover", "sort_order": 0}], extra_headers={"Prefer": "resolution=merge-duplicates,return=minimal"})
        photos += 1
        imported += 1

    print(f"Imported {imported} source records; uploaded {photos} locally authorized images.")
    print("Records awaiting editorial review remain private. Check public pages after the migration.")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (KeyError, ValueError, RuntimeError) as error:
        print(str(error), file=sys.stderr)
        raise SystemExit(1)
