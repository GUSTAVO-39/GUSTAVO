import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const font = await readFile(join(process.cwd(), "src/fonts/Parisienne.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#081226",
          borderRadius: 32,
          border: "3px solid #6366f1",
          color: "#a78bfa",
          fontFamily: "Parisienne",
          fontSize: 52,
          paddingTop: 10,
        }}
      >
        G
      </div>
    ),
    { ...size, fonts: [{ name: "Parisienne", data: font, style: "normal" }] },
  );
}
