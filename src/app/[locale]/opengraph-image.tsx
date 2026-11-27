import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const runtime = "edge";
export const alt = "Asha Celebration | Marriage Lawn, Party Lawn & Hotel";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function Image({ params }: Props) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale || "en";
  const hi = locale === "hi";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#FAF5EC",
          border: "16px solid #3e0c16",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#b8893b",
            }}
          >
            {hi ? "शाही उत्सव परिसर" : "Grand Celebration Venue"}
          </span>
          <span
            style={{
              fontSize: "16px",
              color: "#3e0c16",
              fontWeight: 600,
            }}
          >
            ashacelebration.com
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              fontSize: "68px",
              fontWeight: 700,
              color: "#3e0c16",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            {hi ? site.nameHi : site.name}
          </h1>
          <p
            style={{
              fontSize: "28px",
              fontWeight: 400,
              color: "#2A2320",
              margin: 0,
            }}
          >
            {hi
              ? "मैरिज लॉन · पार्टी लॉन · सुसज्जित होटल कमरे"
              : "Marriage Lawn · Party Lawn · Guest Hotel Rooms"}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "24px",
            borderTop: "1px solid rgba(0,0,0,0.15)",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              color: "#b8893b",
              fontWeight: 600,
            }}
          >
            {hi ? "एकल समर्पित परिसर" : "United at One Serene Address"}
          </span>
          <div
            style={{
              display: "flex",
              gap: "24px",
              fontSize: "16px",
              color: "rgba(42,35,32,0.8)",
            }}
          >
            <span>Weddings</span>
            <span>·</span>
            <span>Receptions</span>
            <span>·</span>
            <span>Overnight Stay</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
