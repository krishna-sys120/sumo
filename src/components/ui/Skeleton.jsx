export function Skeleton({ className = '' }) {
  return (
    <span
      className={`relative block overflow-hidden rounded-2xl bg-ink/[0.07] dark:bg-white/10 ${className}`}
      aria-hidden="true"
    >
      <span className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent dark:via-white/10" />
    </span>
  )
}

export default function PageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-24 pt-10 sm:px-8" role="status" aria-label="Loading page">
      <Skeleton className="h-7 w-32 rounded-full" />
      <Skeleton className="mt-5 h-14 w-3/4 max-w-lg" />
      <Skeleton className="mt-3 h-5 w-full max-w-md" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-36 rounded-4xl" />
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  )
}
