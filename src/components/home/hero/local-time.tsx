"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  weekday: "long",
});

function offsetLabel(now: Date) {
  const localOffset = -now.getTimezoneOffset();
  const phtOffset = 480;
  const diff = localOffset - phtOffset;

  if (diff === 0) return "// same time as you";

  const absolute = Math.abs(diff);
  const hours = Math.floor(absolute / 60);
  const minutes = absolute % 60;
  const parts = [hours ? `${hours}h` : "", minutes ? `${minutes}m` : ""]
    .filter(Boolean)
    .join(" ");

  return `// ${parts} ${diff > 0 ? "ahead" : "behind"}`;
}

export function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span>
      {now ? `${formatter.format(now)} · ${dayFormatter.format(now)}` : "--:-- · ------"}
      <span className="text-soft"> {now ? offsetLabel(now) : "// pht"}</span>
    </span>
  );
}
