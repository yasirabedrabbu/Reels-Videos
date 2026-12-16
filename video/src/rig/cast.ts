import type { Accessory, CharacterDef, HairStyle, Outfit } from "../types";

const BLACK = "#1a1412";
const WHITE = "#ebe8e1";

const mk = (
  id: string, gender: "male" | "female", age: number, skin: string, hair: string, hairStyle: HairStyle,
  kind: Outfit["kind"], top: string, bottom: string, shoes: string, accessory: Accessory = "none", look = "",
): CharacterDef => ({
  id, nameBn: id, nameEn: id, role: "lead", gender,
  ageGroup: age <= 12 ? "child" : age <= 17 ? "teen" : age >= 50 ? "elder" : "adult",
  ageYears: age, look, skin, hair, hairStyle, outfit: { kind, top, bottom, shoes }, accessory,
});

// key = shots.py er nam. id = kotha bolar lokjon er nam (lowercase).
export const CAST: Record<string, CharacterDef> = {
  NARRATOR: mk("narrator", "male", 28, "#d0956c", BLACK, "short", "shirt", "#3f78cc", "#2d3648", "#3b2a20"),
  OLDMAN: mk("oldman", "male", 70, "#c08661", WHITE, "short", "panjabi", "#e9e0c8", "#c9c2b0", "#5a4636", "watch", "old man with a long white beard"),
  OLDMAN_Y: mk("oldman", "male", 50, "#c08661", BLACK, "side-part", "shirt", "#2b3a55", "#1f2430", "#111111", "mustache", "businessman"),
  DAUGHTER: mk("daughter", "female", 35, "#dca680", "#1e1210", "long", "salwar", "#8fcab9", "#47877a", "#7a3b3b"),
  DAUGHTER_Y: mk("daughter", "female", 25, "#dca680", "#1e1210", "long", "salwar", "#8fcab9", "#47877a", "#7a3b3b"),
  SON: mk("son", "male", 40, "#c88c64", BLACK, "side-part", "shirt", "#80243a", "#22222b", "#111111", "sunglasses"),
  CHILD: mk("child", "female", 5, "#d6a07a", BLACK, "long", "tshirt", "#c97b63", "#6b4e3d", "#3a2a20"),
  FRIEND: mk("friend", "male", 48, "#b97f5c", BLACK, "short", "shirt", "#7d6a3a", "#2b2b2b", "#111111", "mustache"),
  EXTRA1: mk("extra1", "male", 35, "#c2855e", BLACK, "short", "panjabi", "#6d7a5b", "#d8d3c4", "#3a2a20"),
  EXTRA2: mk("extra2", "female", 33, "#d29a74", "#241a16", "bun", "sari", "#b4533c", "#b4533c", "#3a2a20"),
};