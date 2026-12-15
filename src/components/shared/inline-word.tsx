import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A word with a small favicon-style mark. Links carry a screenshot preview
 * (browser chrome + image) that rises above the word on hover/focus.
 * All styling is Tailwind utilities; `group` on the link drives the mark
 * and preview states that used to live in `.inline-link*` CSS classes.
 */
export function InlineWord({
  href,
  icon,
  preview,
  plain,
  tile,
  children,
}: {
  href?: string;
  icon: string;
  preview?: string;
  plain?: boolean;
  tile?: boolean;
  children: ReactNode;
}) {
  const body = (
    <span className="relative whitespace-nowrap">
      <span
        className={cn(
          "relative mr-1.5 inline-block h-5 w-5 overflow-hidden align-[-3px] transition-transform duration-[280ms] ease-(--ease-out) group-hover:scale-[1.18] group-hover:-rotate-[8deg]",
          plain
            ? "overflow-visible rounded-none"
            : "rounded-[22%]",
          tile && "bg-black",
        )}
      >
        <Image
          src={icon}
          alt=""
          width={20}
          height={20}
          unoptimized
          className="block h-full w-full object-cover"
        />
      </span>
      {children}
      {preview ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-10 hidden w-64 -translate-x-1/2 translate-y-1 scale-[0.96] overflow-hidden rounded-[10px] bg-card opacity-0 shadow-[0_0_0_1px_var(--border),0_12px_32px_-8px_rgb(0_0_0/0.35)] transition-[opacity,translate,scale] duration-150 ease-(--ease-out) [transform-origin:bottom] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-hover:duration-200 group-hover:delay-[80ms] group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 group-focus-visible:duration-200 group-focus-visible:delay-[80ms] max-[999px]:left-0 max-[999px]:translate-x-0 [@media(hover:hover)]:block",
          )}
        >
          <span className="flex items-center gap-2 px-2 py-1.5">
            <span className="flex shrink-0 gap-1">
              <span className="size-1.5 rounded-full bg-window-red" />
              <span className="size-1.5 rounded-full bg-window-yellow" />
              <span className="size-1.5 rounded-full bg-window-green" />
            </span>
            <span className="mr-[34px] h-2.5 flex-1 rounded-full bg-muted" />
          </span>
          <Image
            src={preview}
            alt=""
            width={256}
            height={160}
            sizes="256px"
            quality={90}
            loading="eager"
            className="block aspect-[8/5] h-auto w-full object-cover object-top shadow-[0_-1px_0_var(--border)]"
          />
        </span>
      ) : null}
    </span>
  );

  if (!href) {
    return <span className="text-inherit">{body}</span>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group text-foreground underline decoration-border decoration-1 underline-offset-[3px] hover:decoration-foreground focus-visible:rounded-[2px] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:decoration-foreground"
    >
      {body}
    </a>
  );
}
