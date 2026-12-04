import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared share-card design: warm paper, ink type, one green rule. */
export function ogImage({ kicker, title }: { kicker: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f1ea",
          color: "#171614",
          padding: "72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, color: "#45413a", fontFamily: "Arial, sans-serif" }}>
          <div style={{ width: 56, height: 4, background: "#1e5b47" }} />
          {kicker}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 60 : 72, lineHeight: 1.08, letterSpacing: -1, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#45413a", fontFamily: "Arial, sans-serif" }}>
          <span>Hassan Raza · Full-Stack Software Engineer</span>
          <span>hassan-raza.live</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
