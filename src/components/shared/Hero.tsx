import banner from "../../assets/banner-stack.png";
const Hero = () => {
    return (
        <section className="bg-white min-h-screen flex items-center">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
                <div className="flex-1">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 font-display">
                    Build Your Ideal <br />
                <span className="bg-linear-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
                    Development Stack
                </span>
                </h1>
                <p className="mt-4 max-w-lg mx-auto md:mx-0 leading-relaxed text-page font-sans">
                    Explore frontend, backend, database, and tooling options,
                    compare them side by side, and put together the stack
                    that fits your next project
                </p>
                <div className="mt-6 flex gap-3">
           <a href="#explore" className="px-5 py-2.5 rounded-lg bg-linear-to-r from-orange-500 to-pink-500 text-white text-sm font-semibold shadow-md hover:opacity-90 transition">
              Explore Technologies
            </a>
          <a href="#learn"className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-900 text-sm font-semibold hover:bg-gray-50 transition">
              Learn More
            </a>
            </div>
            </div>
                <div className="flex-1 flex justify-center md:justify-end">
        <img src={banner} alt="" className="w-full max-w-md h-auto" />
                </div>
            </div>
        </section>
    );
};

export default Hero;