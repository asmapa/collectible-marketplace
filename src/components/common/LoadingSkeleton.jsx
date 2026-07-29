const LoadingSkeleton = () => {
  return (
    <div className="animate-pulse rounded-xl bg-white p-4 shadow">

      <div className="h-52 rounded-lg bg-gray-200"></div>

      <div className="mt-4 h-5 w-3/4 rounded bg-gray-200"></div>

      <div className="mt-3 h-4 w-1/2 rounded bg-gray-200"></div>

      <div className="mt-5 h-6 w-24 rounded bg-gray-200"></div>

    </div>
  );
};

export default LoadingSkeleton;