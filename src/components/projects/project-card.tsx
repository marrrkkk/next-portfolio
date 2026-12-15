import Image from "next/image";
import Link from "next/link";
import { Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

function IconAction({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex size-10 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors duration-100 hover:bg-foreground/[0.04] hover:text-foreground"
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  );
}

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-auto min-h-110 w-full flex-col justify-start border-dashed border-border p-3 transition-all duration-300",
        className,
      )}
    >
      <Link
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative -mr-3 block h-58 w-full cursor-pointer overflow-hidden rounded-md bg-neutral-900 dark:bg-neutral-200"
        aria-label={`${project.title}: open project`}
      >
        <Image
          src={project.wallpaper}
          alt=""
          aria-hidden
          fill
          sizes="(max-width: 768px) 90vw, 420px"
          className="object-cover"
        />

        <div className="absolute -right-13 -bottom-5 w-[360px] max-w-[calc(100%+52px)] rounded-xl border-[5px] border-white/30 transition-all duration-200 group-hover:-right-10 group-hover:-bottom-3">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            width={720}
            height={395}
            sizes="(max-width: 768px) 90vw, 360px"
            className="h-auto w-full rounded-lg"
          />
        </div>
      </Link>

      <div className="mt-3 flex w-full flex-1 flex-col justify-start">
        <div className="flex flex-col">
          <div className="flex flex-col">
            <p className="text-xl font-semibold text-foreground">
              {project.title}
            </p>
            <p className="text-sm text-muted-foreground">
              {project.subtitle}
            </p>
          </div>
          <div>
            <p className="mt-3 mb-2 text-sm text-muted-foreground">
              {project.description}
            </p>
          </div>
        </div>

        <div className="flex-1" />

        <div className="grid min-h-13 h-auto w-full grid-cols-[1fr_auto] items-center py-2">
          <div className="flex flex-wrap items-center gap-1.5 py-1">
            {project.tags.map((tag) => (
              <p
                key={tag}
                className="rounded-sm border border-dotted border-border bg-band px-2 py-1 text-[11px] sm:text-xs"
              >
                {tag}
              </p>
            ))}
          </div>
          <div className="flex items-center justify-end gap-1">
            <IconAction href={project.href} label="Website">
              <Globe className="text-xl" strokeWidth={1.7} />
            </IconAction>
            {project.github ? (
              <IconAction href={project.github} label="GitHub">
                <FaGithub className="text-xl" />
              </IconAction>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
