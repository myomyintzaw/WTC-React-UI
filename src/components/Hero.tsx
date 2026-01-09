
import type { HeroData } from "../type/type";


export default function Hero({heroData}:{heroData:HeroData}) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroData.image}
          alt="Boxing Gym"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h2 className="text-red-600 font-bold uppercase tracking-[0.5em] mb-4 ">
         {heroData.title}
        </h2>
        <h1 className="font-heading text-7xl md:text-9xl leading-none mb-6 text-white ">
          {heroData.subtitle1} 
          <span className="text-red-600">{heroData.subtitle2}</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
         {heroData.description}
        </p>
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 justify-center items-center">
          <a
            href={heroData.buttonLink}
            className="bg-red-600 text-white px-10 py-4 font-bold rounded-lg hover:bg-white hover:text-black transition-all"
          >
           {heroData.buttonLabel}
          </a>
          <a
            href="#video"
            className="flex items-center justify-center space-x-3 text-white hover:text-red-600 transition-colors group"
          >
            <span className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 transition-all">
              <i data-lucide="play" className="fill-current"></i>
            </span>
            <span className="font-bold">SEE THE ACTION</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-10 hidden lg:block opacity-40">
        <div className="text-6xl font-heading text-outline">01 / IRON FIST</div>
      </div>
    </section>
  );
}
