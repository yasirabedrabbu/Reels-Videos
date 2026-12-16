import argparse, array, hashlib, io, json, os, re, sys, time, wave
from pathlib import Path

import requests
from dotenv import load_dotenv

import config as C

HERE = Path(__file__).resolve().parent
OUT, CACHE = HERE / "output", HERE / "cache"
load_dotenv(HERE / ".env")


def parse():
    parts = []
    for no, line in enumerate((HERE / "script.txt").read_text(encoding="utf-8-sig").splitlines(), 1):
        line = line.strip()
        if not line:
            continue
        if line.startswith("#"):
            parts.append([])
            continue
        if not parts:
            parts.append([])
        if re.match(r"\[(BGM|SFX)", line):
            parts[-1].append(("cue", line))
            continue
        m = re.match(r"([A-Z]+):\s*(.+)", line)
        if not m or m[1] not in C.VOICES:
            sys.exit(f"script.txt line {no}: speaker thik nei")
        who, emotion, slow = m[1], None, 0.0
        for token in re.split(r"(\[[^\]]+\])", m[2]):
            token = token.strip()
            if token.startswith("["):
                tag = token[1:-1]
                if tag.startswith(("SFX", "BGM")):
                    parts[-1].append(("cue", token))
                elif tag in C.PAUSES:
                    parts[-1].append(("pause", C.PAUSES[tag]))
                elif tag == "slowly":
                    slow = -0.1
                elif tag in C.EMOTIONS:
                    emotion, slow = C.EMOTIONS[tag], 0.0
                else:
                    print(f"line {no}: oporichito tag [{tag}]")
                continue
            for text in re.split(r"(?<=[।?!])\s+", token):
                text = text.replace('"', "").strip()
                if re.search(r"\w", text):
                    speed = round(min(1.5, max(0.6, C.VOICES[who][1] + slow)), 2)
                    parts[-1].append(("say", (who, text, emotion, speed)))
        parts[-1].append(("pause", C.GAP_LINE))
    return parts


def tts(who, text, emotion, speed):
    body = {
        "model_id": C.MODEL, "transcript": text, "voice": C.VOICES[who][0], "language": "bn",
        "output_format": {"container": "wav", "encoding": "pcm_s16le", "sample_rate": C.RATE},
        "generation_config": {"speed": speed, "volume": 1},
    }
    if emotion:
        body["generation_config"]["emotion"] = emotion
    cached = CACHE / (hashlib.sha1(json.dumps(body, sort_keys=True).encode()).hexdigest() + ".wav")
    if cached.exists():
        return cached.read_bytes()

    key = os.getenv("CARTESIA_API_KEY")
    if not key:
        sys.exit("CARTESIA_API_KEY pawa jay nai (.env check korun)")
    error = ""
    for attempt in range(1, 5):
        try:
            r = requests.post("https://api.cartesia.ai/tts/bytes", json=body, timeout=120,
                              headers={"X-API-Key": key, "Cartesia-Version": C.VERSION})
            if r.ok:
                temp = cached.with_suffix(".tmp")
                temp.write_bytes(r.content)
                temp.replace(cached)
                return r.content
            error = f"{r.status_code}: {r.text}"
            if r.status_code != 429 and r.status_code < 500:
                break
        except requests.RequestException as e:
            error = str(e)
        time.sleep(attempt * 3)
    sys.exit(f"API error ({who}) {error}")


def trim(data):
    """Clip er shuru ar sesher faka ongsho kete dey, jate SRT timing mile."""
    with wave.open(io.BytesIO(data)) as w:
        samples = array.array("h", w.readframes(w.getnframes()))
    loud = [i for i, s in enumerate(samples) if abs(s) > 250]
    if not loud:
        return samples.tobytes()
    margin = int(C.RATE * 0.06)
    return samples[max(0, loud[0] - margin):loud[-1] + margin].tobytes()


def silence(sec):
    return b"\x00\x00" * int(C.RATE * sec)


def length(audio):
    return len(audio) / 2 / C.RATE


def chunks(text):
    result = [""]
    for word in text.split():
        if result[-1] and len(result[-1]) + len(word) + 1 > C.CAPTION_CHARS:
            result.append(word)
        else:
            result[-1] = f"{result[-1]} {word}".strip()
    return result


def build(name, items):
    audio, subs, cues = bytearray(), [], []
    total = sum(kind == "say" for kind, _ in items)
    done = 0
    for kind, value in items:
        if kind == "cue":
            cues.append((length(audio), value))
        elif kind == "pause":
            audio += silence(value)
        else:
            done += 1
            print(f"{name} {done}/{total} {value[0]}")
            clip = trim(tts(*value))
            start, dur = length(audio), length(clip)
            pieces = chunks(value[1])
            chars = sum(map(len, pieces))
            for piece in pieces:
                end = start + dur * len(piece) / chars
                subs.append((start, end, piece))
                start = end
            audio += clip + silence(C.GAP_SENTENCE)
    return bytes(audio), subs, cues


def stamp(sec):
    ms = round(sec * 1000)
    return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"


def save(name, audio, subs, cues):
    with wave.open(str(OUT / f"{name}.wav"), "wb") as w:
        w.setparams((1, 2, C.RATE, 0, "NONE", "NONE"))
        w.writeframes(audio)
    (OUT / f"{name}.srt").write_text(
        "".join(f"{i}\n{stamp(a)} --> {stamp(b)}\n{t}\n\n" for i, (a, b, t) in enumerate(subs, 1)),
        encoding="utf-8")
    (OUT / f"{name}_cues.txt").write_text(
        "\n".join(f"{stamp(t)}  {c}" for t, c in cues), encoding="utf-8")
    sec = length(audio)
    print(f"Saved {name}.wav ({int(sec // 60)}m {sec % 60:.0f}s)")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--part", type=int)
    ap.add_argument("--dry", action="store_true")
    args = ap.parse_args()

    parts = parse()
    if args.part and not 1 <= args.part <= len(parts):
        sys.exit("Part number thik nei")
    chosen = [args.part] if args.part else range(1, len(parts) + 1)
    if args.dry:
        lines = [v for i in chosen for k, v in parts[i - 1] if k == "say"]
        print(f"{len(lines)} sentence, {sum(len(v[1]) for v in lines)} character")
        return

    OUT.mkdir(exist_ok=True)
    CACHE.mkdir(exist_ok=True)
    full, subs, cues = bytearray(), [], []
    for i in chosen:
        audio, s, c = build(f"part{i}", parts[i - 1])
        save(f"part{i}", audio, s, c)
        offset = length(full)
        subs += [(a + offset, b + offset, t) for a, b, t in s]
        cues += [(t + offset, x) for t, x in c]
        full += audio + silence(C.GAP_PART)
    if not args.part:
        save("full", bytes(full), subs, cues)


if __name__ == "__main__":
    main()