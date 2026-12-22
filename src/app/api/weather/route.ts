import { NextResponse } from "next/server";

export const revalidate = 900;

const HONOLULU_LAT = 21.281;
const HONOLULU_LON = -157.842;

const COMPASS_POINTS = [
  "N",
  "NNE",
  "NE",
  "ENE",
  "E",
  "ESE",
  "SE",
  "SSE",
  "S",
  "SSW",
  "SW",
  "WSW",
  "W",
  "WNW",
  "NW",
  "NNW",
] as const;

function degreesToCompass(degrees: number): string {
  const normalized = ((degrees % 360) + 360) % 360;
  const index = Math.round(normalized / 22.5) % 16;
  return COMPASS_POINTS[index];
}

export interface WeatherPayload {
  windSpeedKnots: number;
  windDirection: string;
  windDegrees: number;
  tempF: number;
}

export async function GET() {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${HONOLULU_LAT}&longitude=${HONOLULU_LON}` +
      `&current=temperature_2m,wind_speed_10m,wind_direction_10m` +
      `&temperature_unit=fahrenheit&wind_speed_unit=kn` +
      `&timezone=Pacific%2FHonolulu`;

    const res = await fetch(url, {
      next: { revalidate: 900 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Upstream weather unavailable" },
        { status: 503 }
      );
    }

    const data = await res.json();
    const current = data?.current;

    if (
      typeof current?.wind_speed_10m !== "number" ||
      typeof current?.wind_direction_10m !== "number" ||
      typeof current?.temperature_2m !== "number"
    ) {
      return NextResponse.json(
        { error: "Malformed weather response" },
        { status: 503 }
      );
    }

    const payload: WeatherPayload = {
      windSpeedKnots: Math.round(current.wind_speed_10m),
      windDirection: degreesToCompass(current.wind_direction_10m),
      windDegrees: Math.round(current.wind_direction_10m),
      tempF: Math.round(current.temperature_2m),
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Weather fetch failed" },
      { status: 503 }
    );
  }
}
