"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ExternalLink, GitMerge } from "lucide-react";
import { cn } from "@/lib/utils";

export type ExperienceContribution = {
  title: string;
  number: string;
  href: string;
  body: string;
  type: string;
  repo?: string;
};

export type ExperienceGroup = {
  company: string;
  contributions: ExperienceContribution[];
};

export function ExperienceList({ groups }: { groups: ExperienceGroup[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="flex w-full flex-col gap-8">
      {groups.map((group) => (
        <div key={group.company} className="flex flex-col">
          {group.company ? (
            <h2 className="pb-2 font-serif text-3xl tracking-tight">
              {group.company}
            </h2>
          ) : null}

          <div className="flex flex-col">
            {group.contributions.map((item) => {
              const id = `${group.company}-${item.repo ?? ""}-${item.number}`;
              const isOpen = open === id;
              const isFix = item.type === "fix";

              return (
                <div
                  key={id}
                  className="border-b border-dashed border-border first:border-t"
                >
                  <div className="flex items-center gap-2 px-1 py-4">
                    <GitMerge
                      className={cn(
                        "size-4 shrink-0",
                        isFix ? "text-purple-400" : "text-green-500",
                      )}
                      strokeWidth={1.9}
                    />
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5 font-sans text-[15px] transition-colors hover:text-foreground"
                    >
                      <span className="font-medium">{item.title}</span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                        #{item.number}
                        <ExternalLink className="size-3" strokeWidth={1.7} />
                        {item.repo ? <span className="text-dim">{item.repo}</span> : null}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : id)}
                      aria-label={isOpen ? "Collapse" : "Expand"}
                      aria-expanded={isOpen}
                      className="cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
                    >
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform duration-300",
                          isOpen && "rotate-180",
                        )}
                        strokeWidth={1.7}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-7 pb-4 text-sm leading-relaxed text-muted-foreground">
                          {item.body}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
