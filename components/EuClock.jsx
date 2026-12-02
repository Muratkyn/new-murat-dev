"use client";
import { useEffect, useState } from "react";

// Live Central European time for the masthead, e.g. "14:32 CET" (or "CEST" in summer).
// Rendered only in the browser so the static page never shows a stale time.
const format = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZoneName: "short",
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type)?.value;
  return `${get("hour")}:${get("minute")} ${get("timeZoneName")}`;
};

const EuClock = () => {
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(format());
    let interval;
    // Sync to the start of the next minute, then tick once a minute.
    const timeout = setTimeout(() => {
      setTime(format());
      interval = setInterval(() => setTime(format()), 60_000);
    }, 60_000 - (Date.now() % 60_000));
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  // Fixed width + tabular digits so nothing shifts; fades in once the time is known.
  return (
    <time
      className={`inline-block min-w-[10ch] text-right tabular-nums transition-opacity duration-500 ${
        time ? "opacity-100" : "opacity-0"
      }`}
    >
      {time ?? "00:00 CET"}
    </time>
  );
};

export default EuClock;
