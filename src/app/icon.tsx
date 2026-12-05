import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#14284b",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 4,
          padding: 7,
          borderRadius: 4,
        }}
      >
        <div style={{ height: 2, background: "#f7f4ec" }} />
        <div style={{ height: 2, background: "#f7f4ec", width: 14 }} />
        <div style={{ height: 2, background: "#f7f4ec" }} />
      </div>
    ),
    { ...size },
  );
}
