import type { BoxingClassData } from "../type/type";

export default function BoxingClass({
  boxingClassData,
}: {
  boxingClassData: BoxingClassData[];
}) {
  return (
    <div>
      {/* Classes Section */}
      <section
        id="classes"
        className="py-32 relative overflow-hidden bg-[#050505]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              {/* text-primary */}
              <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">
                Choose Your Path
              </h2>
              <h3 className="font-heading text-5xl md:text-7xl text-white">
                ELITE CLASSES
              </h3>
            </div>
            <p className="text-gray-400 max-w-sm">
              From raw beginners to professional pugilists, we have the perfect
              program to push your limits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Class 1 */}
            {boxingClassData.map((BoxingClass) => (
              <div
                className="group relative h-125 overflow-hidden rounded-2xl hover-lift"
                key={BoxingClass.id}
              >
                <img
                  src={BoxingClass.image}
                  alt="Cardio Boxing"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full translate-y-8 group-hover:translate-y-0 transition-transform">
                  {/* text-primary */}
                  <div className="text-red-600 font-bold uppercase text-xs mb-2">
                    {BoxingClass.title1}
                  </div>
                  <h4 className="font-heading text-3xl mb-4 text-white">
                    {BoxingClass.title2}
                  </h4>
                  <p className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity mb-6">
                    {BoxingClass.description}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center space-x-2 text-white font-bold group-hover:text-red-600 transition-colors"
                  >
                    <span>LEARN MORE</span>
                    <i data-lucide="arrow-right" className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}

            {/* Class 2 */}
            {/* <div className="group relative h-125 overflow-hidden rounded-2xl md:mt-12 hover-lift">
                <img
                  src="boxing_hero.png"
                  alt="Pro Sparring"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.8] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full translate-y-8 group-hover:translate-y-0 transition-transform">
                  <div className="text-red-600 font-bold uppercase text-xs mb-2">
                    Advanced
                  </div>
                  <h4 className="font-heading text-3xl mb-4 text-white">
                    PRO SPARRING
                  </h4>
                  <p className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity mb-6">
                    Live contact under expert supervision. Test your skills in
                    the ring.
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center space-x-2 text-white font-bold group-hover:text-primary transition-colors"
                  >
                    <span>LEARN MORE</span>
                    <i data-lucide="arrow-right" className="w-4 h-4" />
                  </a>
                </div>
              </div> */}
            {/* Class 3 */}
            {/* <div className="group relative h-125 overflow-hidden rounded-2xl hover-lift">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
                <img
                  src="boxing_trainer_1.png"
                  alt="HIIT Boxing"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 blur-[1px] group-hover:blur-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full translate-y-8 group-hover:translate-y-0 transition-transform">
                  <div className="text-red-600 font-bold uppercase text-xs mb-2">
                    High Intensity
                  </div>
                  <h4 className="font-heading text-3xl mb-4 text-white">
                    HIIT BOXING
                  </h4>
                  <p className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity mb-6">
                    Burn 800+ calories in one session. High energy, heavy bags.
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center space-x-2 text-white font-bold group-hover:text-primary transition-colors"
                  >
                    <span>LEARN MORE</span>
                    <i data-lucide="arrow-right" className="w-4 h-4" />
                  </a>
                </div>
              </div> */}
          </div>
        </div>
      </section>
    </div>
  );
}
