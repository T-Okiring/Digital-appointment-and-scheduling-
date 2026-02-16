import { Skeleton } from "@/components/ui/skeleton"

export function DoctorsListSkeleton() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Skeleton */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <Skeleton className="h-9 w-48 mb-3" />
            <Skeleton className="h-5 w-64" />
          </div>
          <Skeleton className="hidden md:block h-10 w-40 rounded-full" />
        </div>

        {/* Doctors Grid Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i}>
              <Skeleton className="rounded-2xl h-96 mb-5" />
              <Skeleton className="h-6 w-32 mb-2" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
