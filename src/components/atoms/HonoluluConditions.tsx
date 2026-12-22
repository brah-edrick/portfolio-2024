"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";
import type { WeatherPayload } from "@/app/api/weather/route";

export const HonoluluConditions: React.FC = () => {
  const [weather, setWeather] = useState<WeatherPayload | null>(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch("/api/weather", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: WeatherPayload | null) => {
        if (active && data && typeof data.windSpeedKnots === "number") {
          setWeather(data);
        }
      })
      .catch(() => {
        // Silently fall back to static coordinates/location
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const tooltip = weather
    ? `Live conditions off Honolulu — Wind ${weather.windDirection} at ${weather.windSpeedKnots} kt, ${weather.tempF}°F`
    : `${SITE_CONFIG.location} (${SITE_CONFIG.coordinates})`;

  return (
    <div
      title={tooltip}
      className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink-muted min-w-0"
    >
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
      />
      <AnimatePresence mode="wait" initial={false}>
        {weather ? (
          <motion.div
            key="live"
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.22 }}
            className="flex items-center gap-1.5 min-w-0 whitespace-nowrap"
          >
            <span className="hidden lg:inline text-ink font-medium">HNL</span>
            <span
              aria-hidden="true"
              className="hidden lg:inline text-hairline-strong"
            >
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-ink">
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
              ·
            </span>
            <span className="hidden lg:inline">{weather.tempF}°F</span>
            <span className="lg:hidden">HNL</span>
          </motion.div>
        ) : (
          <motion.div
            key="fallback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-2 min-w-0"
          >
            <span className="hidden lg:inline">{SITE_CONFIG.coordinates}</span>
            <span
              aria-hidden="true"
              className="hidden lg:inline text-hairline-strong"
            >
              ·
            </span>
            <span className="uppercase truncate">{SITE_CONFIG.location}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
