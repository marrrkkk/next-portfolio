import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Band, Rule } from "@/components/shared/decor";
import { PageTransition, Rise } from "@/components/shared/motion";
import { SiteFooter } from "@/components/layout/site-footer";

export function SubPage({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <PageTransition className="mx-auto flex min-h-screen w-full max-w-200 flex-col border-x border-dashed border-border px-4 pt-18 sm:px-6 md:px-6">
      <Rise className="mb-6 flex w-full items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-1.5 font-mono text-xs tracking-wider text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5 animate-pulse" strokeWidth={2} />
          Home
        </Link>
      </Rise>

      <Band />

      <Rise className="flex w-full flex-col gap-1 py-7">
        <h1 className="font-serif text-4xl tracking-tight md:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </Rise>

      <Rule className="mb-6" />

      {children}

      <div className="mt-auto" />
      <Band className="mt-10" />
      <SiteFooter />
    </PageTransition>
  );
}
