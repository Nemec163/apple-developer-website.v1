import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 44,
          border: "2px solid rgba(138, 164, 255, 0.22)",
          background:
            "radial-gradient(circle at 24% 18%, rgba(77, 228, 198, 0.18), transparent 42%), linear-gradient(180deg, #091021 0%, #0a1225 100%)",
          color: "#7ff7de",
          fontSize: 56,
          fontWeight: 700,
          letterSpacing: "-3.2px",
        }}
      >
        NMC
      </div>
    ),
    size,
  );
}
