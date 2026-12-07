import { ImageResponse } from "next/og";

export const alt =
  "Blackbuck Courier – London’s courier for the jobs that can’t wait";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(180deg, #2b2e31 0%, #141414 100%)",
          color: "#f4f4f2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              background: "#e60012",
              display: "flex",
            }}
          />
          <span
            style={{
              fontSize: "34px",
              fontWeight: 800,
              letterSpacing: "0.5px",
            }}
          >
            Blackbuck Courier
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.5px",
            }}
          >
            <span>London’s courier for</span>
            <span style={{ color: "#e60012", fontStyle: "italic" }}>
              the jobs that can’t wait.
            </span>
          </div>
          <div style={{ fontSize: "28px", color: "#d6d8d6" }}>
            Same-day, next-day &amp; express delivery across London and the UK.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "4px solid #e60012",
            paddingTop: "20px",
            fontSize: "24px",
            color: "#d6d8d6",
          }}
        >
          <span>Fixed price quoted before every booking</span>
          <span style={{ color: "#ffffff", fontWeight: 700 }}>
            +44 7446 274744
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
