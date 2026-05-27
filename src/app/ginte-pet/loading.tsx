import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="container mx-auto space-y-24 px-4 py-12">
      <section className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div className="space-y-6">
          <Skeleton className="h-3 w-56" />
          <div className="space-y-3">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-3/4" />
          </div>
          <Skeleton className="h-6 w-full max-w-xl" />
          <div className="flex gap-3">
            <Skeleton className="h-12 w-40" />
            <Skeleton className="h-12 w-40" />
          </div>
          <Skeleton className="h-3 w-72" />
        </div>
        <Skeleton className="h-80 w-full max-w-md" />
      </section>

      <section className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-2 text-center">
            <Skeleton className="mx-auto h-12 w-24" />
            <Skeleton className="mx-auto h-3 w-32" />
          </div>
        ))}
      </section>

      <section className="space-y-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <Skeleton className="mx-auto h-3 w-40" />
          <Skeleton className="mx-auto h-9 w-3/4" />
          <Skeleton className="mx-auto h-4 w-2/3" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48 w-full" />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-9 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
          <Skeleton className="aspect-4/3 w-full" />
        </div>
      </section>

      <section className="space-y-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <Skeleton className="mx-auto h-3 w-32" />
          <Skeleton className="mx-auto h-9 w-3/4" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-40 w-full" />
          ))}
        </div>
      </section>
    </div>
  );
}
