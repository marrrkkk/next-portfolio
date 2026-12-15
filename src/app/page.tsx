import type { Metadata } from "next";
import { About } from "@/components/home/about";
import { LazyAlbumShelf } from "@/components/home/album-shelf/lazy";
import { LazyGithubActivity } from "@/components/home/github-activity/lazy";
import { Hero } from "@/components/home/hero";
import { LazyRecentPullRequests } from "@/components/home/recent-pull-requests/lazy";
import { LazyTechStack } from "@/components/home/tech-stack/lazy";
import { WorkExperience } from "@/components/home/work-experience";
import { ProjectCard } from "@/components/projects/project-card";
import { Band, Rule } from "@/components/shared/decor";
import { HandwrittenNote } from "@/components/shared/handwritten-note";
import { PageTransition, Rise } from "@/components/shared/motion";
import { SiteFooter } from "@/components/layout/site-footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import { albums } from "@/lib/data/albums";
import { projects } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <PageTransition className="mx-auto mt-14 min-h-screen w-full max-w-200 gap-2 border-x border-dashed border-border px-4 sm:px-6 md:px-2">
      <Rise>
        <Hero />
      </Rise>

      <Band />

      <Rise>
        <About />
      </Rise>

      <Band />

      <Rise>
        <WorkExperience />
      </Rise>

      <Band />

      <section id="projects" className="relative -mb-2 w-full scroll-mt-20">
        <HandwrittenNote text="stuff i built" side="right" />
        <div className="flex h-10 w-full items-center px-5 sm:px-6">
          <h2 className="font-serif text-3xl tracking-tight">projects</h2>
        </div>

        <Rule className="mt-1" />

        <TooltipProvider>
          <Rise className="-mx-1 grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.slice(0, 4).map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                className={cn(
                  index < 2 && "border-b",
                  index === 2 && "border-b md:border-b-0 md:border-t",
                  index === 3 && "md:border-t",
                  index % 2 === 0 ? "md:border-r" : "md:border-l",
                )}
              />
            ))}
          </Rise>
        </TooltipProvider>
      </section>

      <Band />

      <Rise>
        <LazyTechStack />
      </Rise>

      <Band />

      <Rise>
        <LazyGithubActivity />
      </Rise>

      <Rise>
        <LazyRecentPullRequests />
      </Rise>

      <section className="w-full" aria-label="Music I listen to">
        <div className="relative flex min-h-10 items-center px-5 sm:px-6">
          <HandwrittenNote text={"music i\nlisten to"} className="top-10" />
        </div>

        <Rule className="mt-1" />

        <Rise>
          <LazyAlbumShelf albums={albums} label="Album shelf" revealOnScroll />
        </Rise>
      </section>

      <Band />

      <SiteFooter />
    </PageTransition>
  );
}
