const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function GithubActivitySkeleton() {
  return (
    <div className="flex w-full justify-start overflow-x-auto scrollbar-hide md:justify-center">
      <div className="flex w-[800px] animate-pulse flex-col gap-2 p-2 leading-[1.5]">
        <div className="flex justify-between px-2 text-[10px] text-transparent select-none">
          {MONTHS.map((month) => (
            <span key={month}>{month}</span>
          ))}
        </div>
        <div className="flex gap-[3px]">
          {Array.from({ length: 53 }).map((_, week) => (
            <div key={week} className="flex flex-col gap-[3px]">
              {Array.from({ length: 7 }).map((_, day) => (
                <div
                  key={day}
                  className="h-[11px] w-[11px] rounded-[2px] bg-neutral-200 dark:bg-neutral-800"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between px-1">
          <div className="h-3 w-32 rounded bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-3 w-24 rounded bg-neutral-200 dark:bg-neutral-800" />
        </div>
      </div>
    </div>
  );
}
