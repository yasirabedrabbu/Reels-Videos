STYLE = ("2D flat vector cartoon illustration, Bangladeshi city setting, clean dark outlines, "
         "soft cel shading, rich layered detail, warm cinematic lighting, depth of field, "
         "highly detailed, no text, no letters, no watermark")

CHARS = {
    "NARRATOR": "young Bangladeshi man about 28, short black hair, clean shaven, blue shirt with rolled sleeves, "
                "dark trousers, brown leather office bag, black umbrella",
    "OLDMAN": "70 year old Bangladeshi man, long white beard, thin face, gentle sad eyes, torn off-white panjabi, "
              "luxury gold wristwatch with a green dial on his wrist, a tin plate",
    "DAUGHTER": "35 year old Bangladeshi woman, long black hair tied back, light mint salwar kameez with cream dupatta, "
                "small gold earrings, red trolley bag",
    "SON": "40 year old Bangladeshi man, neat short black hair, wine-red expensive shirt, black sunglasses, "
           "dark trousers, arrogant posture",
}


def shot(at, who, scene, move="push", fx="", text=None, tstyle=None):
    return {"at": at, "who": [w for w in who.split(",") if w], "scene": scene,
            "move": move, "fx": fx, "text": text, "tstyle": tstyle}


# at = caption-er shobdo (oi shobdo jekhane shuru hoy shekhane shot bodlabe) ba second
SHOTS = {
    1: [
        shot(0, "OLDMAN", "extreme close-up of an old man's thin wrist wearing a luxury gold wristwatch with a green dial, "
             "raindrops running over the glass, torn off-white sleeve, golden glint, dark blue rainy evening background",
             "push", "rain,glow", "ভিক্ষুকের হাতে ৫০ লাখের ঘড়ি?", "hook"),
        shot("সাদা", "OLDMAN", "old beggar sitting cross-legged on a rainy city footpath beside a shop shutter, tin plate in front "
             "of him, wet street, warm shop light, medium shot", "push", "rain"),
        shot("অদ্ভুত", "OLDMAN", "close-up of the old man's face, calm waiting eyes looking toward the road, empty tin plate, "
             "he is not begging", "right", "rain"),
        shot("সেদিন", "NARRATOR,OLDMAN", "wide shot, heavy rain at dusk, tin-roof tea stall, rain trees, street lamp glow, puddle "
             "reflections, narrator walking home holding a black umbrella, old man sitting far away on the footpath",
             "pull", "rain,storm"),
        shot("ছাতাটা", "NARRATOR,OLDMAN", "narrator bending forward holding his umbrella over the old man, his eyes drawn to the old "
             "man's hand, rain, over-the-shoulder medium shot", "push", "rain"),
        shot("পঞ্চাশ", "OLDMAN", "extreme close-up of a trembling hand with a gold green-dial wristwatch, gold light glint, dark "
             "rainy background", "push", "rain,glow,flash"),
        shot("জিজ্ঞেস", "NARRATOR,OLDMAN", "two-shot, narrator crouching and asking a question, old man looking up with wary eyes, "
             "rain falling, warm lamp light", "left", "rain"),
        shot("উনি", "OLDMAN", "old man covering the watch with his torn sleeve, nervous face half in shadow, rain", "push", "rain"),
    ],
    2: [
        shot(0, "NARRATOR,OLDMAN", "inside a small tea stall during rain, narrator and old man sitting on a wooden bench, two "
             "steaming tea cups, warm yellow light, medium shot", "push"),
        shot("বিশ", "OLDMAN", "flashback: the same man 20 years younger, black hair and black mustache, wearing a fine suit, "
             "standing proudly in front of a big factory with three chimneys", "pull", "sepia"),
        shot("গাড়ি", "OLDMAN", "flashback: prosperous black-haired man beside a black car and a large house, relatives and friends "
             "smiling and congratulating him, joyful crowd", "right", "sepia"),
        shot("তারপর", "OLDMAN", "flashback: at a desk, a smirking friend slides papers toward the trusting businessman who signs "
             "without reading, dim lamp, ominous mood", "left", "sepia"),
        shot("দুটো", "", "flashback: two factory gates chained shut, dark silhouettes of workers walking away, colors fading, "
             "sad mood", "pull", "sepia"),
        shot("বাকি", "NARRATOR,OLDMAN", "back at the tea stall, narrator asking a question while the old man slowly lowers his tea "
             "cup, tense warm light", "push"),
        shot("ওটা", "OLDMAN", "close-up of the old man's face, bitter eyes filled with tears, steam from the tea cup, whispering",
             "push", "glow"),
    ],
    3: [
        shot(0, "OLDMAN", "flashback: the old man lying weak in a hospital bed in a dim ward, IV drip, tired face, cold blue light",
             "push"),
        shot("ছেলে", "OLDMAN,SON", "the son in sunglasses and wine-red shirt pushing a paper and pen toward his sick father in the "
             "hospital bed, cold smile", "left"),
        shot("সুস্থ", "OLDMAN", "the recovered old man with a small bundle standing in front of his own house door at dusk, shocked",
             "push"),
        shot("তালা", "", "extreme close-up of a brand-new shiny padlock on an old wooden door, lightning flash, dark blue night",
             "push", "flash,storm"),
        shot("তারপর", "NARRATOR,OLDMAN", "rainy footpath at night, narrator gently speaking to the old man who smiles faintly, "
             "medium two-shot, wind", "right", "rain,storm"),
        shot("এটা", "DAUGHTER,OLDMAN", "flashback: young woman, the daughter around 25, shyly handing a small gift box with a gold "
             "wristwatch to her proud father, warm golden light", "push", "glow"),
        shot("ছেলে", "SON,OLDMAN", "the son in sunglasses carrying away documents and keys from a big house while the old man stands "
             "at the doorway, cold light", "left"),
        shot("শুধু", "OLDMAN", "close-up of the old man's hand clutching the gold watch against his chest, tears, soft light",
             "push", "glow,rain"),
    ],
    4: [
        shot(0, "OLDMAN", "old man sitting at dusk on the footpath looking up at an airplane crossing the evening sky, longing eyes",
             "pull"),
        shot("ছেলে", "SON", "son in sunglasses on a phone call in a luxury room, lying calmly, cold light", "left"),
        shot("চাচা", "NARRATOR,OLDMAN", "narrator sitting beside the old man putting a hand on his shoulder, warm tea stall light, "
             "gentle mood", "push"),
        shot("একটা", "NARRATOR,OLDMAN", "narrator raising a smartphone to take a photo of the old man who looks hesitant, evening "
             "footpath", "right"),
        shot("ভয়", "OLDMAN", "close-up of the old man's frightened hopeful eyes, trembling lips", "push"),
        shot("পোস্ট", "NARRATOR", "night, narrator typing on his phone in a dark room, screen glow on his face, hearts and shares "
             "floating up", "push", "glow"),
        shot("রাত", "NARRATOR", "3 AM bedroom, phone glowing and ringing on the bedside table, narrator waking up, dark blue light",
             "pull", "glow"),
        shot("ওপাশে", "DAUGHTER", "close-up of the daughter abroad at night in a small apartment, holding a phone with trembling "
             "hands, tears in her eyes, city lights through the window", "push", "glow"),
        shot("লিখিনি", "NARRATOR", "narrator shocked, wide eyes, phone in hand, dark room lit by the screen", "push", "flash"),
    ],
    5: [
        shot(0, "DAUGHTER", "golden afternoon, a black car stopping beside a city footpath, the daughter stepping out with a red "
             "trolley bag, wind in her hair", "push", "glow"),
        shot("দৌড়ে", "DAUGHTER", "the daughter running along the footpath with open arms toward the old man far ahead, golden "
             "light", "right", "glow"),
        shot("বাবা", "DAUGHTER,OLDMAN", "the daughter hugging the old man tightly, both crying, golden sunset glow, close two-shot",
             "push", "glow"),
        shot("জানতাম", "OLDMAN", "close-up of the old man smiling through tears, soft golden light", "push", "glow"),
        shot("ত্রিশ", "", "flashback: rainy night, a five-year-old Bangladeshi girl in a torn frock shivering with fever on a city "
             "footpath, cold blue light", "push", "rain,flash,sepia"),
        shot("সবাই", "", "flashback: people with umbrellas walking past the shivering little girl without looking, rain, cold "
             "light", "left", "rain,sepia"),
        shot("গাড়ি", "OLDMAN", "flashback: a car stops, a younger black-haired man steps out with an umbrella and lifts the little "
             "girl in his arms, headlights glowing through rain", "push", "rain,sepia"),
        shot("সেই", "DAUGHTER", "back to the present, close-up of the daughter's tearful face looking straight ahead, golden light",
             "push", "glow"),
        shot("যাকে", "DAUGHTER,OLDMAN", "wide shot of father and daughter sitting side by side on the footpath, her head on his "
             "shoulder, warm sunset, city background", "pull", "glow"),
    ],
    6: [
        shot(0, "SON", "sunset, an expensive car braking, the son in sunglasses stepping out stiffly, tense mood", "push", "glow"),
        shot("বাবা", "SON,OLDMAN,DAUGHTER", "the son pointing angrily at the daughter, old man and daughter standing together in the "
             "foreground, tense sunset footpath", "left"),
        shot("বৃদ্ধ", "OLDMAN", "the old man standing slowly, unclasping his gold watch from his wrist, calm dignified face, low "
             "angle, sunset", "push", "glow"),
        shot("পেছনে", "OLDMAN,SON", "close-up of the old man's hand giving the gold watch to the son's hand, soft light",
             "push", "glow"),
        shot("থেমেছিলে", "", "extreme close-up of the back of a gold wristwatch with an empty polished engraved plate in the "
             "center, golden glow", "push", "glow", "বাবা, তুমি সেদিন\nথেমেছিলে।\nতাই আমি আছি।", "engrave"),
        shot("কাঁপতে", "SON", "close-up of the son's trembling hand holding the watch, his face ashamed, eyes wet", "push"),
        shot("রক্ত", "OLDMAN", "low-angle shot of the old man, calm and powerful, warm sunset behind him", "push", "glow"),
        shot("আপনিও", "DAUGHTER", "the daughter smiling warmly with tears, looking toward the camera, soft sunset light",
             "push", "glow"),
        shot("পথে", "NARRATOR", "narrator walking alone on a dusk footpath, slowing to look at a lonely person sitting by the "
             "wall, warm lamp light", "pull"),
        shot("ভালো", "OLDMAN,DAUGHTER", "wide shot, old man and daughter walking away hand in hand toward the sunset, the son "
             "standing small behind them, long shadows", "pull", "glow"),
        shot("সাবস্ক্রাইব", "", "dusk with floating fireflies over an empty city footpath, deep blue and warm gold, peaceful",
             "push", "glow", "গল্প জোনাকি", "subscribe"),
    ],
}