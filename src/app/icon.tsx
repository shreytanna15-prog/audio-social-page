import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e0e14",
          borderRadius: 14,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            background:
              "linear-gradient(135deg, #6338FF 0%, #A23BFF 48%, #FF2BB5 100%)",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
