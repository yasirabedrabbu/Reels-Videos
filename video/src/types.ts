export type Emotion = "neutral" | "happy" | "sad" | "angry" | "shocked" | "cry" | "laugh" | "scared" | "sleepy" | "sneaky";
export type MouthShape = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "X";
export type HairStyle = "bald" | "messy" | "side-part" | "bun" | "long" | "short";
export type Accessory = "none" | "mustache" | "glasses" | "sunglasses" | "cap" | "headphones" | "backpack" | "gamchha" | "watch";
export type AgeGroup = "child" | "teen" | "young-adult" | "adult" | "middle-aged" | "elder";
export type CharacterRole = "lead" | "support" | "extra" | "voice-only" | "offscreen";
export type Outfit = {
  kind: "tshirt" | "shirt" | "panjabi" | "sari" | "salwar" | "hoodie" | "vest" | "uniform" | "jersey" | "pyjama";
  top: string;
  bottom: string;
  shoes: string;
};
export type CharacterDef = {
  id: string;
  nameBn: string;
  nameEn: string;
  role: CharacterRole;
  gender: "male" | "female";
  ageGroup: AgeGroup;
  ageYears: number;
  look: string;
  skin: string;
  hair: string;
  hairStyle: HairStyle;
  outfit: Outfit;
  accessory: Accessory;
};