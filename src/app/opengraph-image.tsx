import { ImageResponse } from "next/og";
import { siteName } from "@/lib/site";

export const alt = `${siteName}: explore global economic data`;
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
          padding: "80px",
          background: "#09101f",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#1d4ed8",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: 6,
              padding: "0 12px 12px",
            }}
          >
            <div style={{ width: 8, height: 16, background: "#ffffff" }} />
            <div style={{ width: 8, height: 26, background: "#ffffff" }} />
            <div style={{ width: 8, height: 36, background: "#93c5fd" }} />
          </div>
          <div style={{ fontSize: 30, fontWeight: 600, color: "#cbd5e1" }}>
            ODA Platform
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
            {siteName}
          </div>
          <div style={{ fontSize: 30, color: "#93c5fd" }}>
            Explore global economic data · Drupal 12 · World Bank API
          </div>
        </div>

        <div style={{ fontSize: 24, color: "#94a3b8" }}>
          Open-source project · Development site uses sample data
        </div>
      </div>
    ),
    { ...size },
  );
}
