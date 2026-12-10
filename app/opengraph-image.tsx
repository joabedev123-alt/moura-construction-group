import { ImageResponse } from "next/og";

export const alt =
  "Moura Construction Group — crown molding and finish carpentry in Southwest Florida";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0B0B0B",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              background: "#FF7900",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "42px",
              fontWeight: 700,
            }}
          >
            M
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "42px", fontWeight: 700, letterSpacing: "4px" }}>MOURA</span>
            <span style={{ fontSize: "22px", letterSpacing: "6px" }}>GROUP</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "54px", lineHeight: 1.05, maxWidth: "920px" }}>
            Crown molding and finish carpentry in Southwest Florida
          </div>
          <div style={{ fontSize: "24px", color: "#BDBDBD" }}>
            Fort Myers · Cape Coral · Naples · Bonita Springs
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
