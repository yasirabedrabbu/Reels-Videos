import { useCurrentFrame, useVideoConfig } from "remotion";

export const Watch = ({ size }: { size: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const second = (frame / fps) * 6;
  const shine = ((frame / fps) % 1.5) * 500 - 150;

  return (
    <svg width={size} height={size} viewBox="0 0 400 400">
      <rect x="145" y="0" width="110" height="400" rx="20" fill="#b8892e" />
      <circle cx="200" cy="200" r="145" fill="#e8bd52" />
      <circle cx="200" cy="200" r="122" fill="#123a2e" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x="196" y="90" width="8" height="24" fill="#f7e3a1"
          transform={`rotate(${i * 30} 200 200)`} />
      ))}
      <path d="M200 200 L150 165" stroke="white" strokeWidth="12" strokeLinecap="round" />
      <path d="M200 200 L255 135" stroke="white" strokeWidth="8" strokeLinecap="round" />
      <path d="M200 225 L200 95" stroke="#ff5a4f" strokeWidth="4"
        transform={`rotate(${second} 200 200)`} />
      <circle cx="200" cy="200" r="10" fill="#f7e3a1" />
      <clipPath id="face"><circle cx="200" cy="200" r="145" /></clipPath>
      <rect x={shine} y="0" width="35" height="400" fill="white" opacity="0.25"
        clipPath="url(#face)" />
    </svg>
  );
};