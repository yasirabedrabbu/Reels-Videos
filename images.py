import argparse, base64, io, os, sys, time
from pathlib import Path

import requests
from dotenv import load_dotenv
from PIL import Image

import shots as S

HERE = Path(__file__).resolve().parent
load_dotenv(HERE / ".env")
PUBLIC = HERE / "video" / "public"
SHOTS_DIR, CHARS_DIR = PUBLIC / "shots", PUBLIC / "chars"
MODEL = "gemini-3.1-flash-image"   # kaj na korle "gemini-3-pro-image" ba "gemini-2.5-flash-image"
URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"


def ask(prompt, refs, aspect):
    key = os.getenv("GEMINI_API_KEY")
    if not key:
        sys.exit(".env e GEMINI_API_KEY pawa jay nai")
    parts = [{"text": prompt}]
    for path in refs:
        parts.append({"inline_data": {"mime_type": "image/jpeg",
                                      "data": base64.b64encode(path.read_bytes()).decode()}})
    body = {"contents": [{"parts": parts}],
            "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": aspect}}}
    error = ""
    for attempt in range(1, 5):
        try:
            r = requests.post(URL, json=body, timeout=300, headers={"x-goog-api-key": key})
        except requests.RequestException as e:
            error = str(e)
            time.sleep(attempt * 4)
            continue
        if r.ok:
            for cand in r.json().get("candidates", []):
                for part in cand.get("content", {}).get("parts", []):
                    blob = part.get("inlineData") or part.get("inline_data")
                    if blob:
                        return Image.open(io.BytesIO(base64.b64decode(blob["data"]))).convert("RGB")
            error = "image pawa jayni: " + r.text[:300]
        else:
            error = f"{r.status_code}: {r.text[:300]}"
            if r.status_code != 429 and r.status_code < 500:
                break
        time.sleep(attempt * 5)
    return error


def save(image, path):
    image.thumbnail((2048, 2048))
    image.save(path, "JPEG", quality=90)


def sheets(force):
    CHARS_DIR.mkdir(parents=True, exist_ok=True)
    for who, look in S.CHARS.items():
        path = CHARS_DIR / f"{who}.jpg"
        if path.exists() and not force:
            continue
        print("character sheet", who)
        prompt = (f"{S.STYLE}. Character reference sheet on a plain light grey background: {look}. Show front view, side "
                  "view and three-quarter view full body, plus three face close-ups (neutral, sad, surprised). "
                  "Exactly the same outfit and face in every view.")
        result = ask(prompt, [], "16:9")
        if isinstance(result, str):
            sys.exit(f"{who} sheet fail: {result}")
        save(result, path)


def shot_prompt(sh, aspect):
    looks = " ".join(f"{w}: {S.CHARS[w]}." for w in sh["who"])
    same = " Attached character sheets define the exact faces, hair and clothes: keep them identical." if sh["who"] else ""
    comp = ("vertical 9:16 composition, key subject in the center, keep the bottom 20 percent calm for captions"
            if aspect == "9:16" else "wide 16:9 cinematic composition")
    return f"{S.STYLE}. {sh['scene']}. {looks}{same} {comp}."


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--part", type=int)
    ap.add_argument("--aspect", choices=["9:16", "16:9"])
    ap.add_argument("--sheets", action="store_true", help="shudhu character sheet")
    ap.add_argument("--force", action="store_true", help="age theke thaka chhobi abar banabe")
    args = ap.parse_args()

    sheets(args.force and args.sheets)
    if args.sheets:
        return
    SHOTS_DIR.mkdir(parents=True, exist_ok=True)
    aspects = [args.aspect] if args.aspect else ["9:16", "16:9"]
    parts = [args.part] if args.part else sorted(S.SHOTS)
    failed = []
    for part in parts:
        for n, sh in enumerate(S.SHOTS[part], 1):
            for aspect in aspects:
                name = f"p{part}s{n}_{'v' if aspect == '9:16' else 'h'}.jpg"
                path = SHOTS_DIR / name
                if path.exists() and not args.force:
                    continue
                print("generating", name)
                result = ask(shot_prompt(sh, aspect), [CHARS_DIR / f"{w}.jpg" for w in sh["who"]], aspect)
                if isinstance(result, str):
                    print("  fail:", result)
                    failed.append(name)
                else:
                    save(result, path)
                time.sleep(1)
    print("Done." if not failed else f"Fail hoyeche: {', '.join(failed)} (abar chalan)")


if __name__ == "__main__":
    main()