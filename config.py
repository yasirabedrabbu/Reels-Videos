MODEL = "sonic-3.6"
VERSION = "2026-08-14"
RATE = 44100

# character: (voice id, speed)
VOICES = {
    "NARRATOR": ("cd983593-81f5-4b9d-abad-21791ee86363", 0.95),  # Arindam
    "OLDMAN": ("ddf9ec71-3337-4a8a-a318-9a42f72433e2", 0.88),    # Rupam
    "DAUGHTER": ("59ba7dee-8f9a-432f-a6c0-ffb33666b654", 0.98),  # Pooja
    "SON": ("314be1d2-3d14-468d-be40-08a1af7df49d", 1.08),       # Kian
}

GAP_SENTENCE = 0.25
GAP_LINE = 0.55
GAP_PART = 1.5
CAPTION_CHARS = 42

PAUSES = {"pause": 0.7, "long pause": 1.4, "sighs": 0.5, "sniffs": 0.4}

# emotion: ei emotion er shob tag
_GROUPS = {
    "calm": "calm softly quietly",
    "curious": "curious",
    "contemplative": "thoughtful",
    "determined": "serious determined firm",
    "surprised": "gasps surprised shocked",
    "mysterious": "whispers suspenseful",
    "hesitant": "hesitant",
    "anxious": "nervous tense",
    "nostalgic": "nostalgic",
    "proud": "proud",
    "apologetic": "regretful",
    "disappointed": "bitter",
    "sad": "sad crying tearful emotional",
    "scared": "fearful",
    "affectionate": "warmly gently sincere",
    "anticipation": "hopeful",
    "excited": "excited",
    "confused": "confused",
    "frustrated": "annoyed",
    "angry": "angry",
    "happy": "cheerful",
}
EMOTIONS = {tag: emo for emo, tags in _GROUPS.items() for tag in tags.split()}
EMOTIONS.update({
    "low voice": "mysterious", "voice breaking": "sad",
    "voice trembling": "scared", "deeply emotional": "affectionate",
})