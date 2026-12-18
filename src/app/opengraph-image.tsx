import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f3efe6",
          color: "#14241c",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
        }}
      >
        <div style={{ color: "#0c6b3d", fontSize: 28, letterSpacing: 1 }}>nigeria-location-data</div>
        <div style={{ fontSize: 68, lineHeight: 1.05, maxWidth: 900 }}>
          The state, the LGA, and the place.
        </div>
        <div style={{ fontSize: 28, color: "#5c6b62" }}>
          37 states · 774 LGAs · 875 familiar locations
        </div>
      </div>
    ),
    { ...size },
  );
}
