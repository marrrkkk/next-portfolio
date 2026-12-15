"use client";

import { Check, Copy } from "lucide-react";
import { useCopyEmail } from "@/lib/hooks/use-copy-email";

/** Icon-only copy button paired with the footer Email link. */
export function CopyEmailButton({ email }: { email: string }) {
  const { copied, copy } = useCopyEmail(email);

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "copied" : "Copy email"}
      className="grid size-6 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors duration-200 hover:bg-hover hover:text-foreground"
    >
      {copied ? (
        <Check className="size-3.5" aria-hidden />
      ) : (
        <Copy className="size-3.5" aria-hidden />
      )}
    </button>
  );
}
