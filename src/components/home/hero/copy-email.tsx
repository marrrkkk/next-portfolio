"use client";

import { useCopyEmail } from "@/lib/hooks/use-copy-email";

export function CopyEmail({ email }: { email: string }) {
  const { copied, copy } = useCopyEmail(email);

  return (
    <span className="relative inline-flex min-w-0 items-center">
      <button
        type="button"
        onClick={copy}
        aria-label="copy my email address"
        className="truncate border-b border-transparent transition-colors duration-200 hover:border-line-2 hover:text-foreground"
      >
        {email}
      </button>
      <span
        aria-live="polite"
        className="pointer-events-none absolute left-full ml-2 text-[11px] text-soft opacity-0 transition-opacity duration-200 data-[copied=true]:opacity-100"
        data-copied={copied}
      >
        {copied ? "copied" : ""}
      </span>
    </span>
  );
}
