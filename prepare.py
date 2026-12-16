import array, json, math, wave
from pathlib import Path

import config as C
import run
import sfx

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


def main():
    PUBLIC.mkdir(parents=True, exist_ok=True)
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
        with wave.open(str(PUBLIC / f"part{number}.wav"), "wb") as w:
            w.setparams((1, 2, C.RATE, 0, "NONE", "NONE"))
            w.writeframes(bytes(audio))
        timeline.append({"part": number, "duration": run.length(audio), "captions": captions,
                         "cues": cues, "mouth": mouth_levels(bytes(audio))})
        print(f"part{number}: {run.length(audio):.1f} sec, {len(cues)} sfx")
    sfx.make_all(PUBLIC)
    (SRC / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()