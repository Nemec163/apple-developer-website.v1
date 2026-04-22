import { ImageResponse } from "next/og";

export const alt = "NMC software studio building web, mobile, and AI systems.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const canvasStyle = {
  width: "100%",
  height: "100%",
  display: "flex",
  position: "relative" as const,
  overflow: "hidden" as const,
  background:
    "radial-gradient(circle at 14% 16%, rgba(77, 228, 198, 0.12), transparent 28%), radial-gradient(circle at 84% 12%, rgba(132, 104, 255, 0.14), transparent 22%), linear-gradient(180deg, #060816 0%, #040713 42%, #050916 100%)",
  color: "#f8fbff",
};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={canvasStyle}>
        <div
          style={{
            position: "absolute",
            inset: 40,
            borderRadius: 36,
            border: "1px solid rgba(138, 164, 255, 0.12)",
            background: "rgba(7, 12, 26, 0.76)",
            boxShadow: "0 30px 90px rgba(2, 5, 14, 0.52)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "64px 72px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                color: "#6f7c99",
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              Software studio
            </div>
            <div
              style={{
                fontSize: 96,
                fontWeight: 700,
                letterSpacing: "-0.08em",
                lineHeight: 0.9,
              }}
            >
              NMC
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              maxWidth: 760,
            }}
          >
            <div
              style={{
                fontSize: 56,
                fontWeight: 600,
                letterSpacing: "-0.06em",
                lineHeight: 0.94,
              }}
            >
              Ship the software your business actually needs.
            </div>
            <div
              style={{
                color: "#a4b0ca",
                fontSize: 28,
                lineHeight: 1.45,
              }}
            >
              Web platforms, mobile apps, and AI automations. Senior-only delivery. One
              accountable lead.
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
