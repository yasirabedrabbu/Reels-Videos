import array, math, random, wave

RATE = 44100


def noise(t, state, smooth):
    state[0] += smooth * (random.uniform(-1, 1) - state[0])
    return state[0]


def tone(freq, t):
    return math.sin(2 * math.pi * freq * t)


SOUNDS = {
    # name: (seconds, function(t, state))
    "rain": (4, lambda t, s: noise(t, s, 0.6) * 0.25),
    "street": (3, lambda t, s: noise(t, s, 0.04) * 0.8),
    "wind": (4, lambda t, s: noise(t, s, 0.02) * (1.2 + tone(0.4, t))),
    "thunder": (3, lambda t, s: noise(t, s, 0.015) * 5 * math.exp(-1.3 * t)),
    "heartbeat": (2, lambda t, s: tone(55, t) * math.exp(-18 * (t % 0.5)) * 0.8),
    "tick": (3, lambda t, s: tone(2200, t) * math.exp(-90 * (t % 0.5)) * 0.4),
    "shutter": (0.4, lambda t, s: noise(t, s, 0.9) * math.exp(-60 * (t % 0.14))),
    "ring": (2.4, lambda t, s: (tone(880, t) + tone(1100, t)) * 0.2 * (t % 1.2 < 0.6)),
    "brake": (1.2, lambda t, s: tone(1500 - 500 * t, t) * 0.2 * math.exp(-1.5 * t)),
    "car": (2.5, lambda t, s: noise(t, s, 0.03) * 2 * math.sin(math.pi * t / 2.5)),
    "door": (0.6, lambda t, s: (tone(90, t) + noise(t, s, 0.2)) * math.exp(-14 * t)),
    "piano": (3, lambda t, s: tone((523, 659, 784)[min(int(t * 2), 2)], t)
              * math.exp(-3 * (t if t > 1 else t % 0.5)) * 0.3),
    "bgm": (8, lambda t, s: (tone(220, t) + tone(261.625, t) + tone(329.625, t))
            * 0.08 * (0.6 - 0.4 * math.cos(2 * math.pi * t / 8))),
}


def make_all(folder):
    random.seed(1)
    for name, (seconds, func) in SOUNDS.items():
        state = [0.0]
        data = array.array("h", (
            int(32000 * max(-1, min(1, func(i / RATE, state))))
            for i in range(int(RATE * seconds))))
        with wave.open(str(folder / f"{name}.wav"), "wb") as w:
            w.setparams((1, 2, RATE, 0, "NONE", "NONE"))
            w.writeframes(data.tobytes())