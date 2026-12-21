import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const BARS = [
  { x: 54, y: 78, height: 24, opacity: 0.55 },
  { x: 70, y: 62, height: 56, opacity: 0.8 },
  { x: 86, y: 48, height: 84, opacity: 1 },
  { x: 102, y: 64, height: 52, opacity: 0.8 },
  { x: 118, y: 78, height: 24, opacity: 0.55 },
];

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
          background: "#0A0A0A",
          borderRadius: 40,
        }}
      >
        {BARS.map((bar) => (
          <div
            key={bar.x}
            style={{
              position: "absolute",
              left: bar.x,
              top: bar.y,
              width: 10,
              height: bar.height,
              borderRadius: 5,
              background: "#FF7322",
              opacity: bar.opacity,
            }}
          />
        ))}
      </div>
    ),
    size,
  );
}
