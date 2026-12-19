export default function ProductSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse space-y-3 rounded-lg border border-gray-200 p-4 dark:border-gray-700"
        >
          <div className="h-6 w-40 rounded bg-gray-300 dark:bg-gray-700" />
          <div className="h-4 w-32 rounded bg-gray-300 dark:bg-gray-700" />
          <div className="h-4 w-24 rounded bg-gray-300 dark:bg-gray-700" />
          <div className="h-4 w-full rounded bg-gray-300 dark:bg-gray-700" />
          <div className="h-8 w-28 rounded bg-gray-300 dark:bg-gray-700" />
        </div>
      ))}
    </div>
  );
}