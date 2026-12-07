import { ImageResponse } from "next/og";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "linear-gradient(125deg,#080b14,#34216d,#2563eb)",
        color: "white",
        padding: 72,
      }}
    >
      <b style={{ fontSize: 42 }}>Brand2Flow</b>
      <div style={{ display: "flex", fontSize: 84, lineHeight: 1.05 }}>
        Your entire social media world. One intelligent platform.
      </div>
      <div style={{ fontSize: 30 }}>Connect. Automate. Grow.</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
