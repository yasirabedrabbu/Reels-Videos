import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions } from "./Captions";
import { Cast } from "./Cast";
import { Character } from "./Character";
import { Hook } from "./Hook";
import { Background, FIRST, Overlay, RULES, Scene } from "./Scenes";
import { FPS, timeline } from "./data";

const CAMERA = [[1, 0], [1.1, 2], [1.04, -2], [1.14, 0]];

export const Part = ({ part }: { part: number }) => {
  const frame = useCurrentFrame();
  const data = timeline[part - 1];
  const now = frame / FPS;

  let scene: Scene = FIRST[part];
  let since = 0;
  for (const [word, next] of RULES[part]) {
    const hit = data.captions.find((c) => c.text.includes(word));
    if (hit && hit.start <= now && hit.start >= since) {
      scene = next;
      since = hit.start;
    }
  }

  const [zoom, pan] = CAMERA[Math.floor(now / 4) % CAMERA.length];
  const drift = 1 + (now % 4) * 0.008;
  const people = ["street", "tea", "hospital", "door"].includes(scene);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <AbsoluteFill style={{
        transform: `scale(${zoom * drift}) translateX(${pan}%)`, transformOrigin: "50% 65%",
        filter: part === 2 && (scene === "factory" || scene === "sign") ? "sepia(0.85)" : undefined,
      }}>
        <Background scene={scene} part={part} since={since} />
        {people && <Cast part={part} />}
        {scene === "flashback" && (
          <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 200 }}>
            <Character who="DAUGHTER" height={480} mouth={0} talking emotion="sad" />
          </AbsoluteFill>
        )}
        {scene === "walk" && (
          <AbsoluteFill style={{
            flexDirection: "row", justifyContent: "center", alignItems: "flex-end",
            paddingBottom: 100, transform: `scale(${1 - Math.min(now - since, 6) * 0.07})`,
          }}>
            {(["OLDMAN", "DAUGHTER"] as const).map((who) => (
              <Character key={who} who={who} height={850} mouth={0} talking={false} emotion="happy" />
            ))}
          </AbsoluteFill>
        )}
      </AbsoluteFill>
      <Overlay scene={scene} since={since} />

      <Audio src={staticFile(`part${part}.wav`)} />
      <Audio src={staticFile("bgm.wav")} loop volume={0.25} />
      {data.cues.map((cue, i) => (
        <Sequence key={i} from={Math.round(cue.time * FPS)} layout="none">
          <Audio src={staticFile(`${cue.sound}.wav`)} volume={0.45} />
        </Sequence>
      ))}

      <Captions captions={data.captions} />
      {part === 1 && (
        <Sequence durationInFrames={3 * FPS}>
          <Hook />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};