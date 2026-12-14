const SkeletonProductGallery = () => {
  return (
    <section className="py-16 lg:py-24 pawlira-product-purchase-section">
      <div className="pawlira-pdp-container">
        <div className="mb-6 h-4 w-48 rounded-md animate-pulse bg-[#ece7dd]" />
        <div className="pawlira-pdp-grid grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="grid grid-cols-1 lg:grid-cols-[80px_minmax(0,1fr)] gap-4 items-start">
              <div className="hidden lg:flex flex-col gap-3">
                {Array(4).fill(0).map((_, i) => (
                  <div key={i} className="aspect-[4/5] w-full rounded-2xl border border-[#e6e1d8] bg-white p-2">
                    <div className="h-full w-full rounded-xl animate-pulse bg-[#f3f0e6]" />
                  </div>
                ))}
              </div>
              <div className="aspect-[4/5] w-full rounded-[22px] border border-[#e6e1d8] bg-white p-6">
                <div className="h-full w-full rounded-2xl animate-pulse bg-[#f5f2ea]" />
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="space-y-5">
              <div className="h-11 w-4/5 rounded-xl animate-pulse bg-[#ece7dd]" />
              <div className="flex items-center gap-3">
                <div className="h-9 w-32 rounded-lg animate-pulse bg-[#ece7dd]" />
                <div className="h-8 w-44 rounded-full animate-pulse bg-[#f0ece3]" />
              </div>
              <div className="space-y-2.5 pt-2">
                <div className="h-4 w-full rounded-md animate-pulse bg-[#ece7dd]" />
                <div className="h-4 w-11/12 rounded-md animate-pulse bg-[#ece7dd]" />
                <div className="h-4 w-3/4 rounded-md animate-pulse bg-[#ece7dd]" />
              </div>
              <div className="rounded-[20px] border border-[#e6e1d8] bg-white p-5 sm:p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-12 rounded-xl animate-pulse bg-[#f5f2ea]" />
                  <div className="h-12 rounded-xl animate-pulse bg-[#f5f2ea]" />
                </div>
                <div className="h-13 w-full rounded-full animate-pulse bg-[#e5dfd4]" />
                <div className="space-y-2 pt-3 border-t border-[#ece8e2]">
                  <div className="h-6 w-full rounded-md animate-pulse bg-[#f5f2ea]" />
                  <div className="h-6 w-full rounded-md animate-pulse bg-[#f5f2ea]" />
                  <div className="h-6 w-full rounded-md animate-pulse bg-[#f5f2ea]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkeletonProductGallery;
