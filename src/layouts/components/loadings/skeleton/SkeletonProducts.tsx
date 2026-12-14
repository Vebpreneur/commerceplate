const SkeletonProducts = () => {
  return (
    <div className="pawlira-catalog-page">
      <section className="pawlira-catalog-intro">
        <div className="container pawlira-catalog-width">
          <div className="h-11 w-56 rounded-xl animate-pulse bg-[#ece7dd]" />
          <div className="mt-3 h-5 w-80 max-w-full rounded-lg animate-pulse bg-[#ece7dd]" />
        </div>
      </section>
      <div className="container pawlira-catalog-width pawlira-catalog-whisker-section">
        <div className="pawlira-catalog-top-row">
          <div className="hidden md:block h-8 w-36 rounded-lg animate-pulse bg-[#ece7dd]" />
          <div className="h-11 w-36 rounded-[10px] animate-pulse bg-[#ece7dd] ml-auto" />
        </div>
        <div className="pawlira-catalog-whisker-layout">
          <div className="hidden md:flex flex-col gap-3">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="h-12 w-full rounded-lg animate-pulse bg-[#f0ece3]" />
            ))}
          </div>
          <div className="pawlira-catalog-grid">
            {Array(6).fill(0).map((_, index) => (
              <div key={index}>
                <div className="aspect-[5/6] w-full rounded-[15px] animate-pulse bg-[#f0ece3]" />
                <div className="pt-3.5 space-y-2">
                  <div className="h-5 w-3/4 rounded-md animate-pulse bg-[#ece7dd]" />
                  <div className="h-3.5 w-11/12 rounded-md animate-pulse bg-[#f0ece3]" />
                  <div className="h-4 w-24 rounded-md animate-pulse bg-[#ece7dd]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonProducts;
