import array, json, math, sys, wave
from pathlib import Path

import config as C
import run
import sfx
import shots as S

ROOT = Path(__file__).resolve().parent
PUBLIC = ROOT / "video" / "public"
SRC = ROOT / "video" / "src"
CUES = {"heartbeat": "heartbeat", "rain": "rain", "street": "street", "clock": "tick",
        "wind": "wind", "thunder": "thunder", "passing": "car", "shutter": "shutter",
        "ringing": "ring", "car door": "door", "brakes": "brake", "piano": "piano"}


def mouth_levels(audio):
    samples = array.array("h", audio)
    step = C.RATE // 30
    loud = []
    for i in range(0, len(samples), step):
        block = samples[i:i + step]
        loud.append(math.sqrt(sum(s * s for s in block) / len(block)))
    top = sorted(loud)[int(len(loud) * 0.95)] or 1
    return [0 if v < top * 0.12 else 1 if v < top * 0.35 else 2 if v < top * 0.65 else 3
            for v in loud]


def plan(part, captions, total):
    items, prev = [], -1.0
    for n, sh in enumerate(S.SHOTS[part], 1):
        at = sh["at"]
        if isinstance(at, str):
            hit = next((c for c in captions if c["start"] > prev + 0.01 and at in c["text"]), None)
            if not hit:
                for c in captions:
                    print(f'  {c["start"]:6.2f}  {c["text"]}')
                sys.exit(f"part{part} shot{n}: '{at}' caption e pawa jayni (upore caption list dekhun)")
            prev = hit["start"]
            start = max(0.0, prev - 0.1)
        else:
            prev = start = float(at)
        items.append({"id": f"p{part}s{n}", "start": start, "end": 0.0, "move": sh["move"],
                      "fx": sh["fx"], "text": sh["text"], "tstyle": sh["tstyle"]})
    for a, b in zip(items, items[1:]):
        a["end"] = b["start"]
    items[-1]["end"] = total
    for it in items:
        if it["end"] - it["start"] < 1.2:
            print(f'  warning: {it["id"]} matro {it["end"] - it["start"]:.1f} sec')
    return items


def main():
    PUBLIC.mkdir(parents=True, exist_ok=True)
    SRC.mkdir(parents=True, exist_ok=True)
    run.CACHE.mkdir(exist_ok=True)
    timeline = []
    for number, items in enumerate(run.parse(), 1):
        audio, captions, cues = bytearray(), [], []
        for kind, value in items:
            if kind == "pause":
                audio += run.silence(value)
            elif kind == "cue" and value.startswith("[SFX"):
                for word, sound in CUES.items():
                    if word in value.lower():
                        cues.append({"time": run.length(audio), "sound": sound})
            elif kind == "say":
                who, text, emotion, _ = value
                clip = run.trim(run.tts(*value))
                start, dur = run.length(audio), run.length(clip)
                pieces = run.chunks(text)
                total = sum(map(len, pieces))
                for piece in pieces:
                    end = start + dur * len(piece) / total
                    captions.append({"start": start, "end": end, "text": piece,
                                     "speaker": who, "emotion": emotion or "calm"})
                    start = end
                audio += clip + run.silence(C.GAP_SENTENCE)
        audio += run.silence(C.GAP_PART)
        total_sec = run.length(audio)
        with wave.open(str(PUBLIC / f"part{number}.wav"), "wb") as w:
            w.setparams((1, 2, C.RATE, 0, "NONE", "NONE"))
            w.writeframes(bytes(audio))
        timeline.append({"part": number, "duration": total_sec, "captions": captions, "cues": cues,
                         "shots": plan(number, captions, total_sec), "mouth": mouth_levels(bytes(audio))})
        print(f"part{number}: {total_sec:.1f} sec, {len(timeline[-1]['shots'])} shots, {len(cues)} sfx")
    sfx.make_all(PUBLIC)
    (SRC / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()