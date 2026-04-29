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
          borderRadius: 14,
          border: "1px solid rgba(245, 245, 240, 0.18)",
          background: "linear-gradient(180deg, #111111 0%, #070707 100%)",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            background: "#f5f5f0",
            color: "#0a0a0a",
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: "-1.2px",
          }}
        >
          N
        </div>
      </div>
    ),
    size,
  );
}
