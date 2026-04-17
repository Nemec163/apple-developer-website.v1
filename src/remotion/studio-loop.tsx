import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type StudioLoopProps = {
  variant: "hero" | "signal";
};

const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

function clampOpacity(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function StudioLoop({ variant }: StudioLoopProps) {
  const frame = useCurrentFrame();
  const { durationInFrames, height, width } = useVideoConfig();
  const cycle = frame % durationInFrames;

  const emberDrift = interpolate(cycle, [0, durationInFrames], [-width * 0.06, width * 0.08], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const coreShift = interpolate(
    cycle,
    [0, durationInFrames / 2, durationInFrames],
    [-24, 18, -24],
    {
      easing: easeOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const backgroundOpacity = interpolate(
    cycle,
    [0, durationInFrames / 2, durationInFrames],
    [0.68, 0.92, 0.7],
    {
      easing: easeOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const cards =
    variant === "hero"
      ? [
          { x: 0.08, y: 0.15, w: 0.26, h: 0.18, label: "release cadence" },
          { x: 0.54, y: 0.2, w: 0.28, h: 0.24, label: "operator handoff" },
          { x: 0.18, y: 0.58, w: 0.38, h: 0.22, label: "system health" },
        ]
      : [
          { x: 0.08, y: 0.18, w: 0.24, h: 0.26, label: "signal intake" },
          { x: 0.39, y: 0.14, w: 0.22, h: 0.22, label: "agent lane" },
          { x: 0.67, y: 0.24, w: 0.22, h: 0.2, label: "review edge" },
          { x: 0.22, y: 0.58, w: 0.28, h: 0.2, label: "release state" },
        ];

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: "#131110",
        color: "#fbf8f3",
        fontFamily: "Geist, sans-serif",
      }}
    >
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(circle at 78% 18%, rgba(181, 75, 59, 0.18), transparent 24%),
            radial-gradient(circle at 20% 70%, rgba(255, 255, 255, 0.04), transparent 18%),
            linear-gradient(160deg, rgba(30, 23, 21, 0.96), rgba(16, 13, 12, 1))
          `,
          opacity: backgroundOpacity,
        }}
      />

      {Array.from({ length: 9 }).map((_, index) => (
        <div
          key={`v-${index}`}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${(index / 8) * 100}%`,
            width: 1,
            background: "rgba(255,255,255,0.05)",
            opacity: 0.28,
          }}
        />
      ))}

      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={`h-${index}`}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${(index / 7) * 100}%`,
            height: 1,
            background: "rgba(255,255,255,0.05)",
            opacity: 0.22,
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          top: height * 0.16,
          left: width * 0.18 + emberDrift,
          width: width * 0.42,
          height: height * 0.42,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(181,75,59,0.7), rgba(181,75,59,0.16) 42%, transparent 74%)",
          filter: "blur(32px)",
          opacity: 0.82,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: `${height * 0.1}px ${width * 0.1}px`,
          borderRadius: 42,
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
          background:
            variant === "hero"
              ? "linear-gradient(145deg, rgba(33,27,26,0.56), rgba(16,13,12,0.24))"
              : "linear-gradient(145deg, rgba(30,24,23,0.46), rgba(16,13,12,0.18))",
          transform: `translate3d(${coreShift}px, 0, 0)`,
        }}
      />

      {cards.map((card, index) => {
        const offset = (cycle + index * 22) % durationInFrames;
        const translateX = interpolate(
          offset,
          [0, durationInFrames / 2, durationInFrames],
          [card.x * width - 22, card.x * width + 12, card.x * width - 22],
          {
            easing: easeOut,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );
        const translateY = interpolate(
          offset,
          [0, durationInFrames / 2, durationInFrames],
          [card.y * height + 10, card.y * height - 16, card.y * height + 10],
          {
            easing: easeOut,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );
        const opacity = interpolate(offset, [0, durationInFrames / 3, durationInFrames], [0.78, 1, 0.82], {
          easing: easeOut,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={card.label}
            style={{
              position: "absolute",
              left: translateX,
              top: translateY,
              width: card.w * width,
              height: card.h * height,
              borderRadius: 32,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(17, 14, 13, 0.56)",
              boxShadow:
                "0 18px 44px rgba(12,8,8,0.22), inset 0 1px 0 rgba(255,255,255,0.05)",
              opacity: clampOpacity(opacity),
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(135deg, rgba(181,75,59,0.14), transparent 42%), linear-gradient(180deg, rgba(255,255,255,0.04), transparent)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 18,
                left: 18,
                right: 18,
                display: "flex",
                justifyContent: "space-between",
                color: "rgba(184,174,163,0.82)",
                fontFamily: "Geist Mono, monospace",
                fontSize: 14,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              <span>{card.label}</span>
              <span>live</span>
            </div>
            <div
              style={{
                position: "absolute",
                left: 18,
                right: 18,
                bottom: 24,
                display: "grid",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: "72%",
                  height: 2,
                  background: "rgba(255,255,255,0.18)",
                }}
              />
              <div
                style={{
                  width: "44%",
                  height: 10,
                  borderRadius: 9999,
                  background: "rgba(181,75,59,0.72)",
                }}
              />
            </div>
          </div>
        );
      })}

      {variant === "signal" ? (
        <div
          style={{
            position: "absolute",
            left: width * 0.16,
            right: width * 0.16,
            bottom: height * 0.16,
            display: "grid",
            gap: 18,
          }}
        >
          {Array.from({ length: 3 }).map((_, index) => {
            const offset = (cycle + index * 18) % durationInFrames;
            const dotX = interpolate(offset, [0, durationInFrames], [-40, width * 0.5], {
              easing: easeOut,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={`lane-${index}`}
                style={{
                  position: "relative",
                  height: 12,
                  borderRadius: 9999,
                  background: "rgba(255,255,255,0.06)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 1,
                    left: dotX,
                    width: 84,
                    height: 10,
                    borderRadius: 9999,
                    background:
                      "linear-gradient(90deg, rgba(181,75,59,0), rgba(181,75,59,0.94), rgba(181,75,59,0))",
                  }}
                />
              </div>
            );
          })}
        </div>
      ) : null}
    </AbsoluteFill>
  );
}
