import { useCurrentFrame, useVideoConfig } from "remotion";

export type Who = "NARRATOR" | "OLDMAN" | "DAUGHTER" | "SON";

const LOOKS = {
  NARRATOR: { skin: "#d0956c", shade: "#a96f4c", hair: "#241712", hi: "#4a3226", top: "#3f78cc", dark: "#2a569a", bottom: "#2d3648", shoe: "#3b2a20" },
  OLDMAN: { skin: "#c08661", shade: "#966043", hair: "#ebe8e1", hi: "#ffffff", top: "#e9e0c8", dark: "#bfb394", bottom: "#8f897a", shoe: "#5a4636" },
  DAUGHTER: { skin: "#dca680", shade: "#b47c5a", hair: "#1e1210", hi: "#4b2e28", top: "#8fcab9", dark: "#5c9b8a", bottom: "#47877a", shoe: "#7a3b3b" },
  SON: { skin: "#c88c64", shade: "#9e6644", hair: "#1b130f", hi: "#3f2c22", top: "#80243a", dark: "#561526", bottom: "#22222b", shoe: "#111111" },
};

const SAD = ["sad", "scared", "apologetic", "disappointed", "nostalgic"];
const ANGRY = ["angry", "frustrated", "determined"];
const WIDE = ["surprised", "excited", "confused", "anxious"];
const SMILE = ["happy", "affectionate", "content", "proud", "anticipation"];
const LINE = "#2b1a14";

type Props = { who: Who; talking: boolean; mouth: number; emotion: string; height: number };

const Arm = ({ d, x, y, sleeve, skin }: { d: string; x: number; y: number; sleeve: string; skin: string }) => (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke={LINE} strokeWidth="52" />
    <path d={d} stroke={sleeve} strokeWidth="44" />
    <g transform={`translate(${x} ${y})`} fill={skin} stroke={LINE} strokeWidth="3">
      <path d="M-17 -8 Q-24 14 -18 30 Q-14 40 -9 30 L-7 22 L-5 38 Q0 46 4 37 L4 23 L8 36 Q14 42 15 32 L13 18 L19 26 Q26 26 22 15 L17 -8 Z" />
    </g>
  </g>
);

export const Character = ({ who, talking, mouth, emotion, height }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = LOOKS[who];
  const t = frame / fps;
  const seed = who.length;
  const old = who === "OLDMAN";
  const woman = who === "DAUGHTER";
  const long = old || woman;

  const phase = (t + seed * 0.7) % 3.4;
  const lid = phase < 0.16 ? Math.sin((phase / 0.16) * Math.PI) : 0;
  const breathe = Math.sin(t * 2 + seed) * 3;
  const mood = talking ? emotion : "calm";
  const arm = talking ? -20 - Math.sin(t * 3.2) * 14 : Math.sin(t * 1.3) * 1.5;
  const tilt = talking ? Math.sin(t * 2.4) * 2.5 : Math.sin(t * 0.9) * 1;
  const look = Math.sin(t * 0.8 + seed) * 3;

  const inner = SAD.includes(mood) ? -11 : ANGRY.includes(mood) ? 11 : 0;
  const lift = WIDE.includes(mood) ? -10 : 0;
  const open = WIDE.includes(mood) ? 17 : 13;
  const curve = SMILE.includes(mood) ? 17 : SAD.includes(mood) || ANGRY.includes(mood) ? -10 : 5;

  const skin = `url(#skin-${who})`;
  const cloth = `url(#cloth-${who})`;
  const body = long
    ? "M135 322 Q200 292 265 322 Q292 340 286 420 L305 705 L268 682 L240 712 L202 690 L165 712 L134 682 L95 705 L114 420 Q108 340 135 322 Z"
    : "M132 322 Q200 292 268 322 Q290 340 280 420 L268 625 Q200 645 132 625 L120 420 Q110 340 132 322 Z";

  return (
    <svg width={(height * 400) / 900} height={height} viewBox="0 0 400 900" overflow="visible">
      <defs>
        <radialGradient id={`skin-${who}`} cx="42%" cy="38%" r="70%">
          <stop offset="55%" stopColor={c.skin} />
          <stop offset="100%" stopColor={c.shade} />
        </radialGradient>
        <linearGradient id={`cloth-${who}`} x1="0" x2="1">
          <stop offset="0" stopColor={c.dark} />
          <stop offset="0.35" stopColor={c.top} />
          <stop offset="1" stopColor={c.dark} />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="885" rx="135" ry="17" fill="black" opacity="0.28" />

      {woman && (
        <g stroke={LINE} strokeWidth="4">
          <path d="M350 655 V555 H392 V655" fill="none" stroke="#555" strokeWidth="10" />
          <rect x="318" y="650" width="105" height="205" rx="18" fill="#c2455f" />
          <path d="M345 670 V835 M370 670 V835 M395 670 V835" opacity="0.3" />
          <circle cx="338" cy="866" r="14" fill="#222" />
          <circle cx="402" cy="866" r="14" fill="#222" />
        </g>
      )}

      <g stroke={LINE} strokeWidth="4" strokeLinejoin="round">
        <path d="M148 600 L150 862 H192 L200 660 L208 862 H250 L252 600 Z" fill={c.bottom} />
        <path d="M148 862 H194 V886 Q160 894 126 884 Q130 866 148 862 Z M206 862 H252 Q270 866 274 884 Q240 894 206 886 Z" fill={c.shoe} />
      </g>

      <g transform={`translate(0 ${breathe})`}>
        {woman && <path d="M118 185 Q75 340 135 440 Q165 420 160 340 L245 340 Q250 420 275 430 Q325 330 282 185 Z" fill={c.hair} stroke={LINE} strokeWidth="4" />}

        <path d="M174 265 V325 Q200 345 226 325 V265 Z" fill={c.shade} stroke={LINE} strokeWidth="4" />
        <path d={body} fill={cloth} stroke={LINE} strokeWidth="4" strokeLinejoin="round" />
        <path d="M145 450 Q160 530 148 600 M255 440 Q240 520 254 590" stroke="black" strokeOpacity="0.15" strokeWidth="6" fill="none" />

        {(who === "NARRATOR" || who === "SON") && (
          <g stroke={LINE} strokeWidth="3" fill={c.top}>
            <path d="M172 310 L200 345 L165 362 Z M228 310 L200 345 L235 362 Z" />
            <path d="M200 345 V625" fill="none" />
            {[385, 440, 495, 550].map((y) => <circle key={y} cx="200" cy={y} r="5" fill="#f4efe4" />)}
            <rect x="222" y="390" width="38" height="42" rx="4" fill="none" />
          </g>
        )}
        {old && (
          <g>
            <path d="M175 315 Q200 340 225 315 M200 335 V500" stroke={c.dark} strokeWidth="7" fill="none" />
            <path d="M140 565 l34 10 -28 26 Z M232 450 l30 -10 -8 36 Z" fill="#b5aa8d" stroke={LINE} strokeWidth="2" strokeDasharray="6 4" />
          </g>
        )}
        {woman && (
          <g fill="none">
            <path d="M140 325 Q225 400 285 640" stroke="#f6e8c4" strokeWidth="30" />
            <path d="M140 325 Q225 400 285 640" stroke="#d9a94a" strokeWidth="4" strokeDasharray="4 10" />
            <path d="M172 318 Q200 355 228 318" stroke="#d9a94a" strokeWidth="6" />
          </g>
        )}

        <Arm d="M143 342 Q95 440 107 540" x={107} y={560} sleeve={c.top} skin={c.skin} />
        {who === "NARRATOR" && (
          <g stroke={LINE} strokeWidth="4">
            <path d="M150 325 L290 545" stroke="#4a3426" strokeWidth="15" />
            <rect x="252" y="528" width="96" height="104" rx="14" fill="#7a533a" />
            <path d="M252 565 H348" />
            <path d="M107 575 V815" stroke="#222" strokeWidth="8" />
            <path d="M107 630 L76 800 Q92 788 107 804 Q122 788 138 800 Z" fill="#2c3a55" />
          </g>
        )}
        {old && (
          <g stroke={LINE} strokeWidth="4">
            <ellipse cx="107" cy="600" rx="72" ry="21" fill="#9ca6ac" />
            <ellipse cx="107" cy="595" rx="56" ry="13" fill="#cfd6da" />
            <circle cx="90" cy="594" r="8" fill="#d9a94a" />
          </g>
        )}

        <g transform={`rotate(${arm} 257 342)`}>
          <Arm d="M257 342 Q308 440 294 540" x={294} y={560} sleeve={c.top} skin={c.skin} />
          {old && (
            <g stroke={LINE} strokeWidth="3">
              <rect x="272" y="528" width="44" height="18" rx="5" fill="#c99a38" />
              <circle cx="294" cy="537" r="19" fill="#f0c75e" />
              <circle cx="294" cy="537" r="13" fill="#123a2e" />
              <path d="M294 537 V528 M294 537 L301 541" stroke="white" />
            </g>
          )}
        </g>

        <g transform={`rotate(${tilt} 200 280)`}>
          {[110, 290].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="195" rx="17" ry="24" fill={c.skin} stroke={LINE} strokeWidth="4" />
              {woman && <circle cx={x} cy="224" r="8" fill="#f0c75e" stroke={LINE} strokeWidth="2" />}
            </g>
          ))}
          <path d="M112 170 Q112 80 200 78 Q288 80 288 170 Q290 232 255 265 Q228 294 200 295 Q172 294 145 265 Q110 232 112 170 Z" fill={skin} stroke={LINE} strokeWidth="4" />

          <path d={old
            ? "M110 190 Q98 76 200 68 Q302 76 290 190 Q272 128 240 118 Q200 108 160 118 Q128 128 110 190 Z"
            : woman
              ? "M110 205 Q92 60 200 62 Q308 60 290 205 Q276 130 215 104 Q190 150 126 160 Z"
              : "M110 175 Q90 70 165 62 Q190 35 245 58 Q308 75 290 175 Q275 118 240 110 Q200 140 125 130 Z"}
            fill={c.hair} stroke={LINE} strokeWidth="4" />
          <path d="M145 100 Q185 72 240 85" stroke={c.hi} strokeWidth="6" fill="none" strokeLinecap="round" />

          {old && (
            <g fill={c.hair} stroke="#b9b5ac" strokeWidth="3">
              <path d="M114 205 Q122 300 150 340 Q170 380 200 388 Q230 380 250 340 Q278 300 286 205 Q265 250 235 246 Q200 232 165 246 Q135 250 114 205 Z" />
              <path d="M165 310 Q172 345 195 370 M235 310 Q228 345 205 370" fill="none" />
            </g>
          )}

          <path d={`M137 ${154 + lift} Q160 ${144 + lift + inner / 2} 182 ${154 + lift + inner}`} stroke={old ? "#d8d4cb" : LINE} strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d={`M218 ${154 + lift + inner} Q240 ${144 + lift + inner / 2} 263 ${154 + lift}`} stroke={old ? "#d8d4cb" : LINE} strokeWidth="9" fill="none" strokeLinecap="round" />

          {[162, 238].map((x) => (
            <g key={x}>
              <clipPath id={`eye-${who}-${x}`}>
                <ellipse cx={x} cy="184" rx="20" ry={open} />
              </clipPath>
              <ellipse cx={x} cy="184" rx="20" ry={open} fill="white" />
              <g clipPath={`url(#eye-${who}-${x})`}>
                <circle cx={x + look} cy="186" r="11" fill="#4a2a18" />
                <circle cx={x + look} cy="186" r="6" fill="#120a06" />
                <circle cx={x + look + 4} cy="181" r="3.5" fill="white" />
                <rect x={x - 22} y={184 - open - 2} width="44" height={lid * (open * 2 + 4)} fill={c.skin} />
              </g>
              <path d={`M${x - 21} 183 Q${x} ${184 - open * 1.35 + lid * open * 2} ${x + 21} 183`} stroke={LINE} strokeWidth={woman ? 6 : 4} fill="none" strokeLinecap="round" />
              {old && <path d={`M${x - 16} 206 Q${x} 212 ${x + 16} 206`} stroke={c.shade} strokeWidth="3" fill="none" />}
            </g>
          ))}

          {who === "SON" && (
            <g stroke="#d9a94a" strokeWidth="4">
              <rect x="133" y="167" width="60" height="36" rx="12" fill="#111" fillOpacity="0.92" />
              <rect x="207" y="167" width="60" height="36" rx="12" fill="#111" fillOpacity="0.92" />
              <path d="M193 178 H207" />
              <path d="M142 176 L162 172 M216 176 L236 172" stroke="white" opacity="0.5" />
            </g>
          )}

          <path d="M203 188 Q196 215 189 226 Q197 236 212 229" stroke={c.shade} strokeWidth="5" fill="none" strokeLinecap="round" />
          {(woman || SMILE.includes(mood)) && [142, 258].map((x) => (
            <ellipse key={x} cx={x} cy="228" rx="17" ry="9" fill="#e0685a" opacity="0.28" />
          ))}

          {talking && mouth > 0 ? (
            <g>
              <ellipse cx="200" cy="260" rx={19 + mouth * 4} ry={3 + mouth * 7} fill="#57161b" stroke={LINE} strokeWidth="4" />
              <rect x="186" y={258 - mouth * 7} width="28" height="6" rx="3" fill="white" />
              {mouth > 1 && <ellipse cx="200" cy={258 + mouth * 6} rx="14" ry="5" fill="#d4636b" />}
            </g>
          ) : (
            <path d={`M176 260 Q200 ${260 + curve} 224 260`} stroke={woman ? "#a8323f" : "#6e2a2a"} strokeWidth={woman ? 9 : 6} fill="none" strokeLinecap="round" />
          )}
          {!old && who !== "DAUGHTER" && who === "SON" && <path d="M176 246 Q200 236 224 246" stroke={c.hair} strokeWidth="7" fill="none" />}

          {SAD.includes(mood) && <path d={`M148 ${206 + ((t * 55) % 55)} q-8 14 0 18 q8 -4 0 -18`} fill="#9adcff" />}
        </g>
      </g>
    </svg>
  );
};