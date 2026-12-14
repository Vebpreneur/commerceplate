const SkeletonFeaturedProducts = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {Array(4)
        .fill(0)
        .map((_, index) => (
          <div key={index} className="rounded-[20px] border border-[#ece8e2] bg-[#faf8f3] overflow-hidden">
            <div className="aspect-square w-full bg-white p-4">
              <div className="h-full w-full rounded-xl animate-pulse bg-[#f5f2ea]" />
            </div>
            <div className="p-4 sm:p-5 space-y-2.5">
              <div className="h-4 w-3/4 rounded-md animate-pulse bg-[#ece7dd]" />
              <div className="h-4 w-20 rounded-md animate-pulse bg-[#ece7dd]" />
            </div>
          </div>
        ))}
    </div>
  );
};

export default SkeletonFeaturedProducts;
