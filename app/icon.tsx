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
          background: "#0A0A0A",
          border: "4px solid #4EDEA3",
          borderRadius: 14,
          color: "#4EDEA3",
          fontFamily: "Arial, sans-serif",
          fontSize: 24,
          fontWeight: 900,
          letterSpacing: 0,
        }}
      >
        HR
      </div>
    ),
    {
      ...size,
    }
  );
}
