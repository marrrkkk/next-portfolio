import { ExperienceItem } from "@/components/home/work-experience/item";
import { Rule } from "@/components/shared/decor";
import { jobs } from "@/lib/data/jobs";

export function WorkExperience() {
  return (
    <section id="experience" className="w-full scroll-mt-20 px-5 sm:px-6">
      <div className="flex items-baseline justify-between gap-4 pt-4 pb-3">
        <h2 className="font-serif text-[30px] leading-[1.1] tracking-[-0.01em]">
          experience
        </h2>
      </div>
      <Rule />
      <ul className="mt-1 flex flex-col">
        {jobs.map((job, index) => (
          <ExperienceItem key={job.company} job={job} defaultOpen={index === 0} />
        ))}
      </ul>
    </section>
  );
}
