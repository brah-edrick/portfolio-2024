"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolio";
import type { WeatherPayload } from "@/app/api/weather/route";

interface HonoluluConditionsProps {
  variant?: "inline" | "stacked";
  showLocation?: boolean;
  className?: string;
}

export const HonoluluConditions: React.FC<HonoluluConditionsProps> = ({
  variant = "inline",
  showLocation = true,
  className = "",
}) => {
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
    ? `Live conditions off Honolulu: Wind ${weather.windDirection} at ${weather.windSpeedKnots} kt, ${weather.tempF}°F`
    : `${SITE_CONFIG.location} (${SITE_CONFIG.coordinates})`;

  if (variant === "inline") {
    return (
      <div
        title={tooltip}
        className={`font-mono text-[11px] tracking-wider text-ink-muted min-w-0 ${className}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {weather ? (
            <motion.div
              key="live-inline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-1.5 whitespace-nowrap"
            >
              {showLocation && (
                <>
                  <span className="uppercase text-ink-muted">HNL</span>
                  <span aria-hidden="true" className="text-hairline-strong">
                    ·
                  </span>
                </>
              )}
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
          ) : (
            <motion.div
              key="fallback-inline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="truncate uppercase"
            >
              {showLocation
                ? `${SITE_CONFIG.location} · ${SITE_CONFIG.coordinates}`
                : SITE_CONFIG.coordinates}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div title={tooltip} className={`font-mono min-w-0 leading-tight ${className}`}>
      <div className="text-[10px] uppercase tracking-[0.14em] text-ink-muted truncate">
        {SITE_CONFIG.location}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {weather ? (
          <motion.div
            key="live"
            initial={{ opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            transition={{ duration: 0.2 }}
            className="mt-0.5 flex items-center gap-1.5 text-[11.5px] tracking-wider text-ink whitespace-nowrap"
          >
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
            <span className="font-medium">
              {weather.windDirection} {weather.windSpeedKnots} KT
            </span>
            <span aria-hidden="true" className="text-hairline-strong">
              /
            </span>
            <span className="text-ink-secondary">{weather.tempF}°F</span>
          </motion.div>
        ) : (
          <motion.div
            key="fallback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="mt-0.5 text-[11px] tracking-wider text-ink-secondary truncate"
          >
            {SITE_CONFIG.coordinates}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
