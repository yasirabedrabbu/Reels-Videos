HOOK = "ভিক্ষুকের হাতে ৫০ লাখের ঘড়ি?"
ENGRAVE = "বাবা, তুমি সেদিন\nথেমেছিলে।\nতাই আমি আছি।"


def A(who, x, pose="stand", hold=None, item=None, lean=0, walk=None):
    return {"who": who, "x": x, "pose": pose, "hold": hold, "item": item, "lean": lean,
            "walk": list(walk) if walk else None}


def car(x0, x1, back=False, lights=False):
    return {"kind": "car", "x0": x0, "x1": x1, "back": back, "lights": lights}


def desk(x):
    return {"kind": "desk", "x0": x, "x1": x, "back": False, "lights": False}


def shot(at, scene, mood, cam, cast=(), move="push", fx="", insert=None, text=None, tstyle=None,
         emo=None, props=()):
    return {"at": at, "scene": scene, "mood": mood, "cam": cam, "cast": list(cast), "move": move,
            "fx": fx, "insert": insert, "text": text, "tstyle": tstyle, "emo": emo, "props": list(props)}


SHOTS = {
    1: [
        shot(0, "street", "rain", "close", insert="watch", fx="rain,glow", text=HOOK, tstyle="hook"),
        shot("সাদা", "street", "rain", "medium", [A("OLDMAN", 0.5, "sit", item="plate")], fx="rain"),
        shot("অদ্ভুত", "street", "rain", "close", [A("OLDMAN", 0.5, "sit", item="plate")], "right", "rain", emo="sad"),
        shot("সেদিন", "street", "rain", "wide",
             [A("NARRATOR", 0.3, item="umbrella,bag", hold="umbrella,bagarm"), A("OLDMAN", 0.72, "sit", item="plate")],
             "pull", "rain,storm"),
        shot("ছাতাটা", "street", "rain", "medium",
             [A("NARRATOR", 0.34, item="umbrella,bag", hold="umbrella,bagarm", lean=5),
              A("OLDMAN", 0.7, "sit", item="plate")], fx="rain"),
        shot("পঞ্চাশ", "street", "rain", "close", insert="watch", fx="rain,glow,flash"),
        shot("জিজ্ঞেস", "street", "rain", "medium",
             [A("NARRATOR", 0.3, "sit"), A("OLDMAN", 0.7, "sit", item="plate")], "left", "rain"),
        shot("উনি", "street", "rain", "close", [A("OLDMAN", 0.5, "sit", hold="clasp", item="plate")], fx="rain", emo="scared"),
    ],
    2: [
        shot(0, "tea", "dusk", "medium",
             [A("NARRATOR", 0.3, "sit", item="bench"), A("OLDMAN", 0.7, "sit", item="bench")]),
        shot("বিশ", "factory", "golden", "medium", [A("OLDMAN_Y", 0.5)], "pull", "sepia,glow", emo="happy"),
        shot("গাড়ি", "street", "golden", "medium",
             [A("EXTRA1", 0.22), A("OLDMAN_Y", 0.5), A("EXTRA2", 0.8)], "right", "sepia", emo="happy",
             props=[car(-0.3, 0.2, back=True)]),
        shot("তারপর", "office", "dusk", "medium",
             [A("OLDMAN_Y", 0.3, "sit", hold="clasp"), A("FRIEND", 0.74)], "left", "sepia", emo="sneaky",
             props=[desk(0.3)]),
        shot("দুটো", "factory_closed", "dusk", "wide",
             [A("EXTRA1", 0.35, walk=(0.35, 0.1)), A("EXTRA2", 0.5, walk=(0.5, 0.2))], "pull", "sepia", emo="sad"),
        shot("বাকি", "tea", "dusk", "medium",
             [A("NARRATOR", 0.3, "sit", item="bench"), A("OLDMAN", 0.7, "sit", item="bench")]),
        shot("ওটা", "tea", "dusk", "close", [A("OLDMAN", 0.5, "sit", item="bench")], fx="glow", emo="sad"),
    ],
    3: [
        shot(0, "hospital", "night", "medium", [A("OLDMAN", 0.5, "sit", item="blanket")], emo="sad"),
        shot("ছেলে", "hospital", "night", "medium",
             [A("OLDMAN", 0.3, "sit", item="blanket"), A("SON", 0.72, item="paper", hold="paperarm")], "left"),
        shot("সুস্থ", "door", "dusk", "medium", [A("OLDMAN", 0.5, item="bundle", hold="bagarm")], emo="shocked"),
        shot("তালা", "door", "night", "close", insert="padlock", fx="flash,storm"),
        shot("তারপর", "street", "night", "medium",
             [A("NARRATOR", 0.3), A("OLDMAN", 0.7, "sit", item="plate")], "right", "rain,storm"),
        shot("এটা", "lounge", "golden", "medium",
             [A("DAUGHTER_Y", 0.32, item="gift", hold="clasp"), A("OLDMAN", 0.68)], fx="glow", emo="happy"),
        shot("ছেলে", "door", "dusk", "medium",
             [A("OLDMAN", 0.3), A("SON", 0.72, item="paper", hold="paperarm")], "left", emo="sad"),
        shot("শুধু", "street", "rain", "close", insert="watch", fx="glow,rain"),
    ],
    4: [
        shot(0, "street", "dusk", "medium", [A("OLDMAN", 0.5, "sit", item="plate")], "pull", "plane", emo="sad"),
        shot("ছেলে", "lounge", "night", "medium", [A("SON", 0.5, item="phone", hold="phoneup")], emo="sneaky"),
        shot("চাচা", "tea", "dusk", "medium",
             [A("NARRATOR", 0.3, "sit", item="bench"), A("OLDMAN", 0.7, "sit", item="bench")]),
        shot("একটা", "street", "dusk", "medium",
             [A("NARRATOR", 0.3, item="phone", hold="phoneup"), A("OLDMAN", 0.7, "sit", item="plate")], "right"),
        shot("ভয়", "street", "dusk", "close", [A("OLDMAN", 0.5, "sit", item="plate")], emo="scared"),
        shot("পোস্ট", "room", "night", "medium", [A("NARRATOR", 0.5, "sit", item="phone", hold="phoneup")], fx="glow,hearts"),
        shot("রাত", "room", "night", "close", insert="ring", fx="glow"),
        shot("ওপাশে", "apt", "night", "close", [A("DAUGHTER", 0.5, item="phone", hold="phoneup")], fx="glow", emo="cry"),
        shot("লিখিনি", "room", "night", "close", [A("NARRATOR", 0.5, "sit", item="phone", hold="phoneup")],
             fx="glow,flash", emo="shocked"),
    ],
    5: [
        shot(0, "street", "golden", "wide", [A("DAUGHTER", 0.62, item="trolley", hold="trolley")], fx="glow",
             props=[car(-0.4, 0.15, back=True)]),
        shot("দৌড়ে", "street", "golden", "medium",
             [A("DAUGHTER", 0.2, walk=(0.15, 0.5), hold="reach"), A("OLDMAN", 0.8, "sit", item="plate")], "right", "glow"),
        shot("বাবা", "street", "golden", "medium",
             [A("DAUGHTER", 0.43, hold="hug", lean=6), A("OLDMAN", 0.57, hold="hug", lean=-6)], fx="glow", emo="cry"),
        shot("জানতাম", "street", "golden", "close", [A("OLDMAN", 0.5)], fx="glow", emo="cry"),
        shot("ত্রিশ", "street", "night", "medium", [A("CHILD", 0.5, "sit")], fx="rain,flash,sepia", emo="scared"),
        shot("সবাই", "street", "night", "medium",
             [A("EXTRA1", 0.2, item="umbrella", hold="umbrella", walk=(0.1, 0.4)), A("CHILD", 0.55, "sit"),
              A("EXTRA2", 0.9, item="umbrella", hold="umbrella", walk=(0.9, 0.62))],
             "left", "rain,sepia", emo="scared"),
        shot("গাড়ি", "street", "night", "medium",
             [A("CHILD", 0.36, "sit"), A("OLDMAN_Y", 0.62, item="umbrella", hold="umbrella")], fx="rain,sepia",
             props=[car(-0.45, -0.1, back=True, lights=True)]),
        shot("সেই", "street", "golden", "close", [A("DAUGHTER", 0.5)], fx="glow", emo="cry"),
        shot("যাকে", "street", "golden", "medium",
             [A("OLDMAN", 0.44, "sit", lean=3), A("DAUGHTER", 0.58, "sit", lean=-3)], "pull", "glow", emo="happy"),
    ],
    6: [
        shot(0, "street", "sunset", "wide", [A("OLDMAN", 0.2), A("DAUGHTER", 0.36), A("SON", 0.78)], fx="glow",
             props=[car(1.4, 0.97, back=True)]),
        shot("বাবা", "street", "sunset", "medium",
             [A("SON", 0.25, hold="point"), A("OLDMAN", 0.6), A("DAUGHTER", 0.82)], "left", "glow", emo="angry"),
        shot("বৃদ্ধ", "street", "sunset", "close", [A("OLDMAN", 0.5, hold="clasp")], fx="glow"),
        shot("পেছনে", "street", "sunset", "medium",
             [A("OLDMAN", 0.33, hold="clasp"), A("SON", 0.67, hold="clasp")], fx="glow"),
        shot("থেমেছিলে", "street", "sunset", "close", insert="engrave", fx="glow", text=ENGRAVE, tstyle="engrave"),
        shot("কাঁপতে", "street", "sunset", "close", [A("SON", 0.5)], emo="sad"),
        shot("রক্ত", "street", "sunset", "close", [A("OLDMAN", 0.5)], fx="glow"),
        shot("আপনিও", "street", "sunset", "close", [A("DAUGHTER", 0.5)], fx="glow", emo="happy"),
        shot("পথে", "street", "dusk", "medium",
             [A("NARRATOR", 0.3, walk=(0.2, 0.45)), A("EXTRA1", 0.78, "sit", item="plate")], "right"),
        shot("ভালো", "street", "sunset", "wide",
             [A("SON", 0.15), A("OLDMAN", 0.5, walk=(0.42, 0.62)), A("DAUGHTER", 0.6, walk=(0.52, 0.72))],
             "pull", "glow", emo="happy"),
        shot("সাবস্ক্রাইব", "street", "night", "wide", [], fx="fireflies,glow", text="গল্প জোনাকি", tstyle="subscribe"),
    ],
}