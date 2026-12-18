import { ImageResponse } from "next/og";

export const alt = "DanDee Clothing — Less ordinary. More you.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "65px 76px", background: "#e9e5dc", color: "#24251f" }}>
      <div style={{ display: "flex", fontSize: 18, letterSpacing: 4 }}>AN INDEPENDENT POINT OF VIEW</div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", alignSelf: "center" }}>
        <div style={{ display: "flex", fontSize: 220, fontWeight: 700, letterSpacing: -16, lineHeight: 1 }}>DanDee<span style={{ color: "#702c38" }}>.</span></div>
        <div style={{ display: "flex", marginTop: 14, fontSize: 19, letterSpacing: 8 }}>CLOTHING</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #24251f40", paddingTop: 24, fontSize: 23 }}><span>Less ordinary. More you.</span><span>For him. For her.</span></div>
    </div>,
    size,
  );
}
