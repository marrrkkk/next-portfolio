"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Job } from "@/lib/data/jobs";
import { duration } from "@/lib/duration";
import { cn } from "@/lib/utils";

const TRANSITION = { duration: 0.25, ease: [0.16, 1, 0.3, 1] as const };

/** Current minute as an external store: server snapshot 0 (no elapsed text
 *  during SSR), client ticks every minute so "present" durations stay fresh. */
function subscribeToMinute(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
}
const getMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => 0;

export function ExperienceItem({
  job,
  defaultOpen,
}: {
  job: Job;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const minute = useSyncExternalStore(
    subscribeToMinute,
    getMinute,
    getServerMinute,
  );
  const reduce = useReducedMotion();
  const id = `role-${job.company.replace(/\W+/g, "-").toLowerCase()}`;
  const elapsed = minute ? duration(job.period, minute * 60_000) : null;
  const transition = reduce ? { duration: 0, ease: TRANSITION.ease } : TRANSITION;

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={id}
        className="group flex w-full items-center gap-3 py-3 text-left"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] text-foreground sm:truncate">
            {job.company}
          </span>
          <span className="block text-[14px] text-muted-foreground sm:truncate">
            {job.role}
            <span className="text-dim sm:hidden"> · {job.period}</span>
          </span>
        </span>
        <span className="hidden shrink-0 grid-cols-1 text-right text-[13px] text-dim tabular-nums sm:grid">
          <span
            className={cn(
              "col-start-1 row-start-1 transition-opacity duration-150 ease-(--ease-out)",
              elapsed && "group-hover:opacity-0 group-focus-visible:opacity-0",
            )}
          >
            {job.period}
          </span>
          {elapsed ? (
            <span
              aria-hidden="true"
              className="col-start-1 row-start-1 text-muted-foreground opacity-0 transition-opacity duration-150 ease-(--ease-out) group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {elapsed}
            </span>
          ) : null}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className={cn(
            "size-3.5 shrink-0 text-dim transition-[rotate,color] duration-[250ms] ease-(--ease-out) group-hover:text-foreground",
            open && "rotate-180",
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1, transition }}
            exit={{ height: 0, opacity: 0, transition }}
            className="overflow-hidden"
          >
            <motion.div
              initial={{ y: -4, filter: "blur(2px)" }}
              animate={{ y: 0, filter: "blur(0px)", transition }}
              className="pb-5"
            >
              <p className="text-[14px] leading-[1.65] text-pretty text-muted-foreground">
                {job.description}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}
