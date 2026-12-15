import { BackToTop } from "@/components/layout/back-to-top";
import { CopyEmailButton } from "@/components/layout/copy-email-button";
import { LazyDitherBand } from "@/components/layout/dither-band/lazy";
import { person } from "@/lib/data/person";

const profileLinks = [
  { label: "GitHub", href: "https://github.com/marrrkkk" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marrrkkk/" },
  { label: "X", href: "https://x.com/marrrkkk__" },
  { label: "Discord", href: "https://discord.com/users/marrrkkk" },
];

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

/**
 * Footer in the measured xevrion.dev pattern: signature + © and link
 * rows at the top, full-bleed dithered wordmark band anchoring the
 * bottom. See docs/shrike-1.8.0-analysis.md.
 */
export async function SiteFooter() {
  const year = await currentYear();

  return (
    <footer className="relative left-1/2 w-screen -translate-x-1/2 bg-background">
      <div className="mx-auto flex w-full max-w-200 flex-col gap-5 px-5 pt-6 pb-5 text-[13px] text-muted-foreground sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-note text-[26px] leading-none text-muted-foreground">
              Mark Louie
            </span>
            <span>
              © {year} {person.name}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="flex items-center gap-1.5">
            <a
              href={`mailto:${person.email}`}
              className="transition-colors duration-200 hover:text-foreground"
            >
              Email
            </a>
            <CopyEmailButton email={person.email} />
          </span>
          {profileLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : { target: "_blank" })}
              className="transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <LazyDitherBand />
      <BackToTop />
    </footer>
  );
}
