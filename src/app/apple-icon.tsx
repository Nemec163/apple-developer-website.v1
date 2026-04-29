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
          borderRadius: 40,
          border: "2px solid rgba(245, 245, 240, 0.18)",
          background: "linear-gradient(180deg, #111111 0%, #070707 100%)",
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            background: "#f5f5f0",
            color: "#0a0a0a",
            fontSize: 68,
            fontWeight: 900,
            letterSpacing: "-3.4px",
          }}
        >
          N
        </div>
      </div>
    ),
    size,
  );
}
