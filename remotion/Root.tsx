import React from "react";
import { Composition } from "remotion";
import {
  HamzahShowreelComposition,
  SHOWREEL_DURATION_FRAMES,
  SHOWREEL_FPS,
} from "./HamzahShowreelComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HamzahShowreel"
        component={HamzahShowreelComposition}
        durationInFrames={SHOWREEL_DURATION_FRAMES}
        fps={SHOWREEL_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          lang: "en",
          showCaptions: true,
        }}
      />
      <Composition
        id="HamzahShowreelAR"
        component={HamzahShowreelComposition}
        durationInFrames={SHOWREEL_DURATION_FRAMES}
        fps={SHOWREEL_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          lang: "ar",
          showCaptions: true,
        }}
      />
    </>
  );
};
