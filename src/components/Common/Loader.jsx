function Loader() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          {/* Close Button */}
          <div className="flex justify-end p-4">
            <div className="w-5 h-5 rounded-full bg-gray-200 animate-pulse"></div>
          </div>

          {/* Title */}
          <div className="px-5">
            <div className="h-5 w-3/4 rounded bg-gray-200 animate-pulse mb-3"></div>

            <div className="h-4 w-full rounded bg-gray-200 animate-pulse mb-2"></div>

            <div className="h-4 w-5/6 rounded bg-gray-200 animate-pulse mb-2"></div>

            <div className="h-4 w-2/3 rounded bg-gray-200 animate-pulse"></div>

            <div className="h-3 w-24 rounded bg-gray-200 animate-pulse mt-5"></div>
          </div>

          {/* Image */}
          <div className="p-5">
            <div className="h-48 rounded-lg bg-gray-200 animate-pulse"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Loader;
