import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 19,
          background: "#F5F0E6",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#7A2330",
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          border: "1.5px solid #7A2330",
          outline: "1px solid #B08D57",
          outlineOffset: "-4px",
          boxSizing: "border-box",
        }}
      >
        MN
      </div>
    ),
    {
      ...size,
    }
  );
}
