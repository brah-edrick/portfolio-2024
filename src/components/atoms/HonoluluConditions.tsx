"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";
import type { WeatherPayload } from "@/app/api/weather/route";

interface HonoluluConditionsProps {
  className?: string;
}

type WeatherStatus = "loading" | "ready" | "error";

export const HonoluluConditions: React.FC<HonoluluConditionsProps> = ({
  className = "",
}) => {
  const [status, setStatus] = useState<WeatherStatus>("loading");
  const [weather, setWeather] = useState<WeatherPayload | null>(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch("/api/weather", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: WeatherPayload | null) => {
        if (!active) return;
        if (data && typeof data.windSpeedKnots === "number") {
          setWeather(data);
          setStatus("ready");
        } else {
          setStatus("error");
        }
      })
      .catch(() => {
        if (active) {
          setStatus("error");
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const tooltip =
    status === "ready" && weather
      ? `Live conditions off Honolulu: Wind ${weather.windDirection} at ${weather.windSpeedKnots} kt, ${weather.tempF}°F`
      : status === "error"
      ? `${SITE_CONFIG.location} (${SITE_CONFIG.coordinates})`
      : undefined;

  return (
    <div
      title={tooltip}
      className={`font-mono text-[0.6875rem] tracking-wider text-ink-muted min-w-0 min-h-[1rem] flex items-center ${className}`}
    >
      {status === "ready" && weather && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-1.5 whitespace-nowrap"
        >
          <span className="hidden lg:inline uppercase text-ink-muted">HNL</span>
          <span
            aria-hidden="true"
            className="hidden lg:inline text-hairline-strong"
          >
            ·
          </span>
          <span className="inline-flex items-center gap-1 text-ink-secondary">
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="w-2.5 h-2.5 text-accent shrink-0"
              style={{
                transform: `rotate(${(weather.windDegrees + 180) % 360}deg)`,
              }}
            >
              <path
                d="M6 1.25L9.25 10.25L6 8.35L2.75 10.25L6 1.25Z"
                fill="currentColor"
              />
            </svg>
            <span>
              {weather.windDirection} {weather.windSpeedKnots} KT
            </span>
          </span>
          <span aria-hidden="true" className="text-hairline-strong">
            /
          </span>
          <span>{weather.tempF}°F</span>
        </motion.div>
      )}

      {status === "error" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="truncate uppercase"
        >
          <span className="hidden lg:inline">{SITE_CONFIG.location} · </span>
          <span>{SITE_CONFIG.coordinates}</span>
        </motion.div>
      )}
    </div>
  );
};
