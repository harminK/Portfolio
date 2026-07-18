import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

// Image generation
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#07110D",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontSize: 72,
            background: "linear-gradient(135deg, #059669, #14B8A6, #A3E635)",
            width: "140px",
            height: "140px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            borderRadius: "28px",
            fontWeight: 900,
            fontFamily: "sans-serif",
            letterSpacing: "-2px",
          }}
        >
          HK
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
