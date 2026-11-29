
function Hero({ productCount = 0 }) {
  function handleShopNow() {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <section className="w-full">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-900 text-white">

        {/* Background Decorations */}
        <div className="absolute -top-20 -right-20 w-56 h-56 sm:w-80 sm:h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-300/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-[500px] sm:h-[500px] border border-white/5 rounded-full pointer-events-none" />

        {/* Main Content */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-5 sm:gap-8 lg:gap-10 px-5 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-12 xl:px-16">

          {/* Left Content */}
          <div className="min-w-0">

            {/* Badge */}
            <span className="inline-flex items-center bg-white/10 border border-white/20 rounded-full px-3 py-1.5 text-[11px] sm:text-sm font-medium backdrop-blur-sm">
              ✨ Your one-stop shopping destination
            </span>

            {/* Heading */}
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold leading-[1.1] tracking-tight mt-5">
              Upgrade Your
              <span className="block text-cyan-300 mt-1">
                Everyday Style
              </span>
            </h1>

            {/* Description */}
            <p className="text-blue-100 text-sm sm:text-base leading-6 sm:leading-7 mt-4 max-w-md">
              Discover products you'll love. Shop the latest styles,
              everyday essentials and amazing deals, all in one place.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mt-6">
              <button
                onClick={handleShopNow}
                className="bg-white text-blue-700 px-5 py-3 sm:px-6 rounded-xl font-semibold text-sm sm:text-base hover:bg-blue-50 active:scale-95 transition-all shadow-md"
              >
                Shop Now →
              </button>

              <button
                onClick={handleShopNow}
                className="border border-white/30 text-white px-5 py-3 sm:px-6 rounded-xl font-semibold text-sm sm:text-base hover:bg-white/10 active:scale-95 transition-all"
              >
                Explore Collection
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-7 sm:mt-9 pt-5 border-t border-white/20 max-w-md">
              <div>
                <p className="text-2xl sm:text-3xl font-bold">
                  {productCount}+
                </p>
                <p className="text-xs sm:text-sm text-blue-200 mt-1">
                  Products
                </p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-bold">100%</p>
                <p className="text-xs sm:text-sm text-blue-200 mt-1">
                  Quality
                </p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-bold">24/7</p>
                <p className="text-xs sm:text-sm text-blue-200 mt-1">
                  Shopping
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative flex justify-center items-center min-h-[230px] sm:min-h-[340px] lg:min-h-[390px] py-5">

            {/* Main Circle */}
            <div className="relative w-48 h-48 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm shadow-2xl">
              <div className="w-36 h-36 sm:w-60 sm:h-60 lg:w-64 lg:h-64 rounded-full bg-white/10 border border-white/10 flex items-center justify-center">
                <span className="text-7xl sm:text-[110px] lg:text-[125px] drop-shadow-xl">
                  🛍️
                </span>
              </div>
            </div>

            {/* Trending Card */}
            <div className="hidden sm:block absolute top-5 right-2 lg:right-5 bg-white text-gray-800 rounded-2xl shadow-xl px-4 py-3 rotate-3 hover:rotate-0 transition-transform">
              <p className="text-xs text-gray-500">Trending</p>
              <p className="font-bold text-sm mt-0.5">👟 Fashion</p>
            </div>

            {/* Best Picks Card */}
            <div className="hidden sm:block absolute bottom-5 left-2 lg:left-5 bg-white text-gray-800 rounded-2xl shadow-xl px-4 py-3 -rotate-3 hover:rotate-0 transition-transform">
              <p className="text-xs text-gray-500">Best Picks</p>
              <p className="font-bold text-sm mt-0.5">🎧 Gadgets</p>
            </div>

            {/* Sale Badge */}
            <div className="hidden sm:flex absolute top-1/2 right-0 lg:right-2 -translate-y-1/2 items-center justify-center bg-yellow-400 text-gray-900 rounded-full w-16 h-16 sm:w-20 sm:h-20 shadow-xl -rotate-12">
              <div className="text-center">
                <span className="text-xs font-bold block">HOT</span>
                <span className="text-lg font-black block">SALE</span>
              </div>
            </div>

            {/* Mobile Label */}
            <div className="sm:hidden absolute bottom-0 bg-white/10 border border-white/20 rounded-full px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
              🛒 Shop your favorites
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
