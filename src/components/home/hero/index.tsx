import Image from "next/image";
import { Clock, Code2, Mail, MapPin } from "lucide-react";
import { CopyEmail } from "@/components/home/hero/copy-email";
import { LocalTime } from "@/components/home/hero/local-time";
import { HandwrittenNote } from "@/components/shared/handwritten-note";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/shared/social-icons";
import { person } from "@/lib/data/person";
import { cn } from "@/lib/utils";

const links = [
  { label: "github", href: "https://github.com/marrrkkk", icon: GitHubIcon },
  { label: "linkedin", href: "https://www.linkedin.com/in/marrrkkk/", icon: LinkedInIcon },
  { label: "x", href: "https://x.com/marrrkkk__", icon: XIcon },
];

function SocialLinks({ className }: { className?: string }) {
  return (
    <nav aria-label="elsewhere" className={cn("flex items-center gap-3", className)}>
      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="flex items-center text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          <Icon className="size-5" />
        </a>
      ))}
    </nav>
  );
}

export function Hero() {
  return (
    <div className="flex w-full flex-col">
      <div className="relative aspect-[3/1] w-full overflow-hidden">
        {/* Duotone halftone clouds, based on a Pexels photo (free license). */}
        <Image
          src="/banner-clouds.webp"
          alt="Halftone clouds in a blue sky"
          fill
          priority
          unoptimized
          sizes="(max-width: 800px) 100vw, 800px"
          className="object-cover"
        />
      </div>

      <section className="-mt-[34px] flex items-end gap-[18px] px-6 pb-[18px] max-sm:-mt-10 max-sm:flex-col max-sm:items-start max-sm:gap-3.5 max-sm:px-5 max-sm:pb-4">
        <div className="relative z-10 size-28 shrink-0 max-sm:size-[92px]">
          <HandwrittenNote text="hire me" side="left" />
          <div className="absolute inset-0 overflow-hidden rounded-[22px] border border-line-2 bg-card shadow-[0_0_0_4px_var(--background)] max-[560px]:rounded-[18px]">
            <Image
              src="/avatar-halftone.webp"
              alt={person.name}
              fill
              priority
              unoptimized
              sizes="112px"
              className="object-cover object-top transition-[filter] duration-300 ease-[ease]"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 pb-1 max-sm:pb-0">
          <div className="flex items-center justify-between gap-3">
            <h1 className="normal-case font-serif text-[40px] leading-none tracking-[-0.015em] whitespace-nowrap max-sm:text-[36px]">
              {person.name}
            </h1>
            <SocialLinks className="hidden shrink-0 md:flex" />
          </div>
          <p className="mt-2 normal-case font-mono text-[13px] leading-[1.5] text-muted-foreground max-sm:text-[12.5px]">
            {person.role}
          </p>
          <SocialLinks className="mt-3 gap-2.5 md:hidden" />
        </div>
      </section>

      <ul className="grid grid-cols-2 gap-x-6 gap-y-[10px] px-5 pt-1.5 pb-5 font-mono text-[13px] leading-[1.5] text-body max-[560px]:grid-cols-1 sm:px-6">
        <li className="flex min-w-0 items-center gap-2.5">
          <Code2 className="size-[15px] shrink-0 text-soft" strokeWidth={1.8} aria-hidden />
          <span className="truncate">available for freelance &amp; full-time</span>
        </li>
        <li className="flex min-w-0 items-center gap-2.5">
          <Clock className="size-[15px] shrink-0 text-soft" strokeWidth={1.8} aria-hidden />
          <LocalTime />
        </li>
        <li className="flex min-w-0 items-center gap-2.5">
          <MapPin className="size-[15px] shrink-0 text-soft" strokeWidth={1.8} aria-hidden />
          <span className="truncate">{person.location}</span>
        </li>
        <li className="flex min-w-0 items-center gap-2.5">
          <Mail className="size-[15px] shrink-0 text-soft" strokeWidth={1.8} aria-hidden />
          <CopyEmail email={person.email} />
        </li>
      </ul>
    </div>
  );
}
