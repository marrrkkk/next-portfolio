"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const fieldClass =
  "h-10 w-full rounded-sm border border-dashed border-border bg-transparent px-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-foreground/40";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="name"
          className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground"
        >
          name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="your name"
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="email"
          className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground"
        >
          email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground"
        >
          message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="tell me about your project…"
          className={`${fieldClass} h-auto min-h-32 resize-y py-2.5 leading-relaxed`}
        />
      </div>

      <Button
        type="submit"
        className="h-10 w-full rounded-sm bg-foreground text-[14px] font-medium text-background hover:bg-foreground/90"
      >
        {sent ? "message sent" : "send message"}
        <Send className="size-3.5" strokeWidth={1.8} />
      </Button>

      {sent ? (
        <p className="text-center text-xs text-muted-foreground">
          thanks for reaching out. i&apos;ll get back to you soon.
        </p>
      ) : null}
    </form>
  );
}
