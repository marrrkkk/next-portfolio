export function RecentPullRequestsSkeleton() {
  return (
    <div className="flex flex-col" aria-hidden>
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-2 border-b border-dashed border-border px-1 py-4 first:border-t"
        >
          <div className="size-4 shrink-0 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-4 flex-1 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-3 w-10 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
        </div>
      ))}
    </div>
  );
}
