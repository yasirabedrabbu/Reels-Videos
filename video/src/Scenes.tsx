import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "./Captions";
import { Character } from "./Character";
import { Watch } from "./Watch";
import { COLORS } from "./data";

export type Scene = "street" | "tea" | "factory" | "sign" | "hospital" | "door" |
  "watch" | "gift" | "post" | "call" | "flashback" | "engraving" | "walk" | "card";

// [caption er je shobdo, scene]
export const RULES: Record<number, [string, Scene][]> = {
  1: [["রোলেক্স", "watch"], ["জিজ্ঞেস", "street"]],
  2: [["চায়ের", "tea"], ["ফ্যাক্টরি", "factory"], ["সই", "sign"], ["বাকি", "tea"]],
  3: [["অসুস্থ", "hospital"], ["তালা", "door"], ["তারপর", "street"], ["বেতনে", "gift"], ["নিল", "street"]],
  4: [["পোস্ট", "post"], ["তিনটায়", "call"], ["লিখিনি", "street"]],
  5: [["ত্রিশ", "flashback"], ["সেই", "street"]],
  6: [["থেমেছিলে", "engraving"], ["কাঁপতে", "street"], ["একবার", "walk"], ["সাবস্ক্রাইব", "card"]],
};

export const FIRST: Record<number, Scene> = {
  1: "street", 2: "tea", 3: "hospital", 4: "street", 5: "street", 6: "street",
};

const Text = ({ x, y, size, fill, children }: {
  x: number; y: number; size: number; fill: string; children: string;
}) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor="middle" fontFamily={fontFamily} fontWeight={700}>
    {children}
  </text>
);

const House = ({ x, color }: { x: number; color: string }) => (
  <g transform={`translate(${x} 700)`} stroke="#2b1a14" strokeWidth="5">
    <rect width="300" height="450" fill={color} />
    <path d="M-30 0 L150 -130 L330 0 Z" fill="#8c3f33" />
    <rect x="110" y="250" width="90" height="200" fill="#4a2c20" />
    {[35, 205].map((wx) => <rect key={wx} x={wx} y="80" width="65" height="90" fill="#f6d27a" />)}
  </g>
);

const Rain = ({ t }: { t: number }) => (
  <g stroke="#cfe6ff" strokeWidth="3" opacity="0.55">
    {Array.from({ length: 160 }, (_, i) => {
      const x = (i * 137) % 1920;
      const y = (i * 251 + t * 1500) % 1920;
      return <path key={i} d={`M${x} ${y} l-12 45`} />;
    })}
  </g>
);

export const Background = ({ scene, part, since }: { scene: Scene; part: number; since: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const [top, bottom] = COLORS[part];
  const age = Math.max(0, t - since);
  const rain = part === 1 || scene === "flashback";
  const flash = scene === "flashback" ? Math.max(0, 1 - age * 2)
    : scene === "door" && age % 2 < 0.12 ? 0.7 : 0;

  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox="0 0 1920 1920" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.2" stopColor={bottom} />
            <stop offset="0.6" stopColor={top} />
          </linearGradient>
        </defs>
        <rect width="1920" height="1920" fill="url(#sky)" />

        {["street", "walk", "flashback"].includes(scene) && (
          <g>
            {[0, 400, 1220, 1620].map((x, i) => (
              <House key={x} x={x} color={["#3f8a80", "#c79352", "#6b7fa8", "#a5606a"][i]} />
            ))}
            <rect y="1150" width="1920" height="770" fill="#6f665e" />
            <rect y="1150" width="1920" height="60" fill="#9a9086" />
            <path d="M880 1150 V560 H990" stroke="#222" strokeWidth="16" fill="none" />
            <circle cx="990" cy="590" r="90" fill="#ffd97a" opacity="0.3" />
          </g>
        )}

        {scene === "tea" && (
          <g stroke="#2b1a14" strokeWidth="5">
            <rect y="420" width="1920" height="1500" fill="#8a5a35" />
            <path d="M360 560 H1560 L1620 700 H300 Z" fill="#b4453a" />
            <rect x="420" y="800" width="1080" height="30" fill="#5c3820" />
            {[500, 640, 780, 1140, 1280, 1420].map((x) => (
              <rect key={x} x={x - 40} y="720" width="80" height="80" rx="10" fill="#d9e6e2" />
            ))}
            <ellipse cx="960" cy="750" rx="90" ry="70" fill="#777f86" />
            <path d={`M960 660 q-40 -50 0 -100 t0 -${100 + Math.sin(t * 3) * 20}`} stroke="white" opacity="0.6" fill="none" />
          </g>
        )}

        {scene === "factory" && (
          <g opacity={Math.max(0.15, 1 - Math.max(0, age - 2) / 3)}>
            {[470, 830, 1190].map((x) => (
              <g key={x}>
                <rect x={x + 180} y="560" width="50" height="300" fill="#4a3520" />
                <path d={`M${x} 1100 V800 L${x + 90} 860 V800 L${x + 180} 860 V800 L${x + 260} 860 V1100 Z`} fill="#6b4c2c" />
              </g>
            ))}
            <g transform={`translate(${500 + age * 120} 1120)`} fill="#2f2014">
              <path d="M0 80 L40 30 L90 0 H220 L280 40 L340 55 V100 H0 Z" />
              <circle cx="80" cy="105" r="35" /><circle cx="260" cy="105" r="35" />
            </g>
          </g>
        )}

        {scene === "sign" && (
          <g>
            <rect x="660" y="520" width="600" height="760" rx="20" fill="#f5ead2" />
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="730" y={620 + i * 70} width="460" height="18" fill="#a8977a" />)}
            <path d="M760 1150 q50 -90 90 0 t90 -10 t100 -20 t110 10" fill="none" stroke="#1d3a8a" strokeWidth="10"
              strokeDasharray="700" strokeDashoffset={Math.max(0, 700 - age * 400)} />
          </g>
        )}

        {scene === "hospital" && (
          <g>
            <rect width="1920" height="1920" fill="#9db8c4" />
            <rect y="1150" width="1920" height="770" fill="#66808c" />
            <rect x="560" y="930" width="800" height="110" rx="20" fill="#eef4f6" />
            <path d="M580 1040 V1180 M1340 1040 V1180 M520 800 V1180" stroke="#48606b" strokeWidth="22" />
            <rect x="1250" y="560" width="200" height="200" fill="white" />
            <path d="M1350 590 V730 M1280 660 H1420" stroke="#d0303c" strokeWidth="44" />
          </g>
        )}

        {scene === "door" && (
          <g transform={`translate(960 900) scale(${1 + Math.min(age, 3) * 0.2}) translate(-960 -900)`}>
            <rect x="710" y="420" width="500" height="900" fill="#5a3a26" stroke="#24140c" strokeWidth="16" />
            <path d="M960 420 V1320" stroke="#24140c" strokeWidth="10" />
            <path d="M915 900 V850 a45 45 0 0 1 90 0 V900" fill="none" stroke="#b9bec4" strokeWidth="24" />
            <rect x="885" y="890" width="150" height="130" rx="20" fill="#d9a94a" />
          </g>
        )}

        {(scene === "watch" || scene === "gift") && (
          <g>
            <rect width="1920" height="1920" fill="#0b0f1a" />
            <g transform="translate(660 560)"><Watch size={600} /></g>
            <Text x={960} y={1320} size={110} fill="#ffd800">{scene === "watch" ? "৫০ লাখ!" : "মেয়ের উপহার"}</Text>
          </g>
        )}

        {scene === "post" && (
          <g>
            <rect x="660" y="480" width="600" height="900" rx="60" fill="#111" />
            <rect x="690" y="540" width="540" height="780" fill="white" />
            <circle cx="960" cy="800" r="150" fill="#b97f5c" />
            <path d="M840 850 Q960 1110 1080 850 Q960 920 840 850" fill="#ebe8e1" />
            <Text x={960} y={1080} size={54} fill="#111">বাবাকে চেনেন?</Text>
            <Text x={960} y={1200} size={60} fill="#d0303c">{`♥ ${Math.floor(age * age * 900)}`}</Text>
            <Text x={960} y={1280} size={46} fill="#2a569a">{`শেয়ার ${Math.floor(age * age * 260)}`}</Text>
          </g>
        )}

        {scene === "card" && (
          <g>
            <rect width="1920" height="1920" fill="#2a1020" />
            <Text x={960} y={760} size={110} fill="#ffd800">গল্প জোনাকি</Text>
            <rect x="660" y="880" width="600" height="160" rx="80" fill="#e0242f" />
            <Text x={960} y={990} size={70} fill="white">সাবস্ক্রাইব করুন</Text>
          </g>
        )}

        {rain && <Rain t={t} />}
        <rect width="1920" height="1920" fill="white" opacity={flash} />
      </svg>
    </AbsoluteFill>
  );
};

export const Overlay = ({ scene, since }: { scene: Scene; since: number }) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const age = frame / fps - since;

  if (scene === "call") {
    return (
      <AbsoluteFill style={{ flexDirection: "row" }}>
        {(["NARRATOR", "DAUGHTER"] as const).map((who, i) => (
          <div key={who} style={{
            flex: 1, display: "flex", justifyContent: "center", alignItems: "flex-end",
            background: i ? "#2b3f6b" : "#141d36", borderLeft: i ? "10px solid white" : undefined,
          }}>
            <Character who={who} height={height * 0.6} mouth={0} talking={false} emotion="surprised" />
          </div>
        ))}
        <AbsoluteFill style={{ alignItems: "center", paddingTop: height * 0.12, fontSize: 130 }}>📞</AbsoluteFill>
      </AbsoluteFill>
    );
  }
  if (scene === "engraving") {
    return (
      <AbsoluteFill style={{ background: "#2a150c", alignItems: "center", justifyContent: "center" }}>
        <div style={{
          width: 800, height: 800, borderRadius: "50%", border: "34px solid #b8892e",
          background: "radial-gradient(#ffe6a3, #d9a94a)", display: "flex",
          alignItems: "center", justifyContent: "center", textAlign: "center",
          fontFamily, fontWeight: 700, fontSize: 62, lineHeight: 1.6, color: "#4a2c0c",
          textShadow: "0 0 24px white", transform: `scale(${0.85 + Math.min(age, 4) * 0.05})`,
        }}>
          বাবা, তুমি সেদিন<br />থেমেছিলে।<br />তাই আমি আছি।
        </div>
      </AbsoluteFill>
    );
  }
  return null;
};