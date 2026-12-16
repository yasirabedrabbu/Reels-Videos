import { Composition, Series } from "remotion";
import { Part } from "./Part";
import { timeline, FPS, frames } from "./data";

const Long = () => (
  <Series>
    {timeline.map((p) => (
      <Series.Sequence key={p.part} durationInFrames={frames(p.duration)}>
        <Part part={p.part} />
      </Series.Sequence>
    ))}
  </Series>
);

export const Root = () => (
  <>
    {timeline.map((p) => (
      <Composition key={p.part} id={`Reel${p.part}`} component={Part}
        defaultProps={{ part: p.part }} durationInFrames={frames(p.duration)}
        fps={FPS} width={1080} height={1920} />
    ))}
    <Composition id="Long" component={Long} fps={FPS} width={1920} height={1080}
      durationInFrames={timeline.reduce((sum, p) => sum + frames(p.duration), 0)} />
  </>
);