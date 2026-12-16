import json, math, sys, wave
from pathlib import Path

import numpy as np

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

# Cartesia emotion -> character er mukher bhab
EMO = {"calm": "neutral", "curious": "neutral", "contemplative": "neutral", "determined": "neutral",
       "surprised": "shocked", "mysterious": "neutral", "hesitant": "neutral", "anxious": "scared",
       "nostalgic": "sad", "proud": "happy", "apologetic": "sad", "disappointed": "sad", "sad": "sad",
       "scared": "scared", "affectionate": "happy", "anticipation": "happy", "excited": "happy",
       "confused": "neutral", "frustrated": "angry", "angry": "angry", "happy": "happy", None: "neutral"}


def mouth_shapes(audio):
    """Prottek 1/30 sec er jonno mukher akriti (A-H, X). Rhubarb er moto na, kintu volume ar sur dekhe."""
    x = np.frombuffer(audio, dtype=np.int16).astype(np.float32)
    step = C.RATE // 30
    n = len(x) // step
    if n == 0:
        return ""
    win = np.hanning(step)
    freqs = np.fft.rfftfreq(step, 1.0 / C.RATE)
    rms, zcr, cent = [], [], []
    for i in range(n):
        b = x[i * step:(i + 1) * step]
        rms.append(float(np.sqrt(np.mean(b * b))))
        zcr.append(float(np.mean(np.abs(np.diff(np.sign(b))) > 0)))
        mag = np.abs(np.fft.rfft(b * win)) + 1e-9
        cent.append(float((freqs * mag).sum() / mag.sum()))
    top = float(np.percentile(rms, 95)) or 1.0
    out = []
    for r, z, c in zip(rms, zcr, cent):
        o = r / top
        if o < 0.1:
            s = "X"
        elif z > 0.22 and o < 0.7:
            s = "B"
        elif o < 0.22:
            s = "A"
        elif o < 0.42:
            s = "F" if c < 900 else "B"
        elif o < 0.68:
            s = "E" if c < 1100 else ("C" if c < 1900 else "H")
        else:
            s = "D" if c < 1500 else "C"
        out.append(s)
    for i in range(1, len(out) - 1):
        if out[i - 1] == out[i + 1] and out[i] != out[i - 1]:
            out[i] = out[i - 1]
    return "".join(out)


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
        item = {k: v for k, v in sh.items() if k != "at"}
        item.update({"id": f"p{part}s{n}", "start": start, "end": 0.0})
        items.append(item)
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
        audio, captions, cues, lines = bytearray(), [], [], []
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
                lines.append({"start": start, "end": start + dur, "speakerIds": [who.lower()],
                              "spokenText": text, "emotion": EMO.get(emotion, "neutral"), "sceneStart": start})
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
        shot_plan = plan(number, captions, total_sec)
        for ln in lines:
            for sh in shot_plan:
                if sh["start"] <= ln["start"] < sh["end"] and sh.get("emo"):
                    ln["emotion"] = sh["emo"]
        timeline.append({"part": number, "duration": total_sec, "captions": captions, "cues": cues,
                         "lines": lines, "shots": shot_plan, "mouth": mouth_shapes(bytes(audio))})
        print(f"part{number}: {total_sec:.1f} sec, {len(shot_plan)} shots, {len(cues)} sfx")
    sfx.make_all(PUBLIC)
    (SRC / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()