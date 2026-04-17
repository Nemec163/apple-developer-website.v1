import { Composition, Folder } from "remotion";

import { StudioLoop, type StudioLoopProps } from "./studio-loop";

export function RemotionRoot() {
  return (
    <Folder name="Studio">
      <Composition
        id="StudioHeroLoop"
        component={StudioLoop}
        defaultProps={{ variant: "hero" } satisfies StudioLoopProps}
        durationInFrames={150}
        fps={30}
        height={1320}
        width={1080}
      />
      <Composition
        id="StudioSignalLoop"
        component={StudioLoop}
        defaultProps={{ variant: "signal" } satisfies StudioLoopProps}
        durationInFrames={150}
        fps={30}
        height={900}
        width={1600}
      />
    </Folder>
  );
}
