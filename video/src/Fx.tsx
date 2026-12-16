const TINT: Record<string, string> = {
  rain: "rgba(120,150,200,0.38)", night: "rgba(45,65,140,0.5)", golden: "rgba(255,200,120,0.3)",
  sunset: "rgba(255,150,80,0.32)", dusk: "rgba(160,130,180,0.3)",
};
export const Tint = ({ mood }: { mood: string }) => (
  <AbsoluteFill style={{ background: TINT[mood] ?? "transparent", mixBlendMode: "multiply" }} />
);

export const Fireflies = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill>
      <svg width={width} height={height}>
        <defs>
          <radialGradient id="ff">
            <stop offset="0" stopColor="#fff27a" stopOpacity="0.95" />
            <stop offset="1" stopColor="#fff27a" stopOpacity="0" />
          </radialGradient>
        </defs>
        {Array.from({ length: 34 }, (_, i) => {
          const x = (((i * 331) % 1000) / 1000) * width + Math.sin(t * 0.7 + i) * 60;
          const y = height * 0.35 + (((i * 197) % 1000) / 1000) * height * 0.55 + Math.cos(t * 0.5 + i * 2) * 50;
          const o = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 + i * 1.7));
          return <circle key={i} cx={x} cy={y} r={26} fill="url(#ff)" opacity={o} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const Hearts = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill>
      <svg width={width} height={height}>
        {Array.from({ length: 12 }, (_, i) => {
          const c = (t * 0.35 + i / 12) % 1;
          const x = width * (0.25 + ((i * 37) % 50) / 100) + Math.sin(c * 9 + i) * 30;
          return (
            <path key={i} transform={`translate(${x} ${height * 0.7 - c * height * 0.5}) scale(${1.2 + (i % 3) * 0.5})`}
              d="M0 -10 C -12 -28 -34 -6 0 20 C 34 -6 12 -28 0 -10 Z" fill="#ff4d6d" opacity={1 - c} />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};