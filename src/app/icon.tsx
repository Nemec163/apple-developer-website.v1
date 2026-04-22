import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 16,
          border: "1px solid rgba(138, 164, 255, 0.22)",
          background:
            "radial-gradient(circle at 25% 20%, rgba(77, 228, 198, 0.18), transparent 45%), linear-gradient(180deg, #091021 0%, #0a1225 100%)",
          color: "#7ff7de",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: "-1.2px",
        }}
      >
        NMC
      </div>
    ),
    size,
  );
}
