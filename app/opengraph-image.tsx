import { ImageResponse } from "next/og";

export const alt = "Hassan Raza - Senior Node.js Developer and Software Architect";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          color: "#F5F5F5",
          padding: "64px",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(135deg, rgba(78,222,163,0.22) 0%, rgba(10,10,10,0) 42%), radial-gradient(circle at 84% 18%, rgba(163,222,254,0.24), transparent 28%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 64,
            bottom: 64,
            width: 360,
            height: 360,
            border: "1px solid rgba(78,222,163,0.28)",
            borderRadius: 24,
            transform: "rotate(8deg)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 12,
              background: "#4EDEA3",
              color: "#0A0A0A",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            HR
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800 }}>Hassan Raza</div>
            <div style={{ fontSize: 22, color: "#A3A3A3" }}>www.hassan-raza.live</div>
          </div>
        </div>
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            maxWidth: 850,
          }}
        >
          <div
            style={{
              display: "flex",
              color: "#4EDEA3",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Senior Node.js Developer
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 70,
              lineHeight: 1.05,
              fontWeight: 900,
              letterSpacing: 0,
            }}
          >
            Backend systems that scale with product ambition.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.35,
              color: "#C4C7C8",
              maxWidth: 760,
            }}
          >
            Node.js, NestJS, PostgreSQL, MongoDB, AWS, and AI workflow integrations.
          </div>
        </div>
        <div
          style={{
            position: "relative",
            display: "flex",
            gap: 16,
            color: "#E5E2E1",
            fontSize: 22,
          }}
        >
          {["Architecture", "APIs", "Databases", "AI Workflows"].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                border: "1px solid rgba(229,226,225,0.18)",
                borderRadius: 8,
                padding: "10px 16px",
                background: "rgba(23,23,23,0.78)",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
