export const SkeletonCard = () => {
  return (
    <div className="card h-full flex flex-col overflow-hidden animate-pulse">
      <div className="h-64 bg-gray-200 shrink-0"></div>
      <div className="p-4 flex-grow flex flex-col">
        <div className="h-6 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
        <div className="flex items-center justify-between mb-3">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
        <div className="h-10 bg-primary-200 rounded"></div>
      </div>
    </div>
  );
};
