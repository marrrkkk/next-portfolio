import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { Rise } from "@/components/shared/motion";
import { SubPage } from "@/components/layout/subpage";
import { person } from "@/lib/data/person";

export const metadata: Metadata = {
  title: "let's connect",
  description: "let's talk about your next project.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "let's connect · mark louie alvarez",
    description: "let's talk about your next project.",
    url: "/contact",
    siteName: "Mark Louie Alvarez",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/ogimage.jpg?v=2",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Mark Louie Alvarez: full stack developer from the philippines",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "let's connect · mark louie alvarez",
    description: "let's talk about your next project.",
    images: ["/ogimage.jpg?v=2"],
    creator: "@marrrkkk__",
  },
};

export default function ContactPage() {
  return (
    <SubPage title="let's connect" description="let's talk about your next project.">
      <Rise className="flex w-full flex-col gap-8">
        <div className="flex items-center gap-2 self-start rounded-full border border-dashed border-border bg-band px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-muted-foreground">
          <span className="animate-live inline-block size-1.5 rounded-full bg-live" />
          available for freelance &amp; remote
        </div>

        <ContactForm />

        <p className="font-mono text-[11px] text-muted-foreground">
          or email me directly at{" "}
          <a
            href={`mailto:${person.email}`}
            className="text-foreground underline decoration-dashed underline-offset-4 transition-opacity hover:opacity-70"
          >
            {person.email}
          </a>
        </p>
      </Rise>
    </SubPage>
  );
}
