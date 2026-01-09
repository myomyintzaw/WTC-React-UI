import type { PricingData } from "../type/type";

export default function Pricing({
  pricingData,
}: {
  pricingData: PricingData[];
}) {
  return (
    <div>
      {/* Pricing Section */}
      <section id="pricing" className="py-32 relative bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <h2 className="text-center text-primary font-bold uppercase tracking-[0.3em] mb-4 text-red-400">
            Join The Club
          </h2>
          <h3 className="text-center font-heading text-6xl mb-20">
            MEMBERSHIP PLANS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic */}
            {/* <div className="glass p-10 rounded-2xl border-white/5 flex flex-col">
              <h4 className="font-heading text-3xl mb-2">BEGINNER</h4>
              <div className="text-4xl font-heading mb-6">
                $49
                <span className="text-sm text-gray-500 font-body">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 grow">
                <li className="flex items-center space-x-3 text-gray-300">
                  <i data-lucide="check" className="text-primary w-5 h-5" />
                  <span>2 Classes per week</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300">
                  <i data-lucide="check" className="text-primary w-5 h-5" />
                  <span>Gym Access (Peak)</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300">
                  <i data-lucide="check" className="text-primary w-5 h-5" />
                  <span>Standard Equipment</span>
                </li>
              </ul>
              <button className="w-full py-4 border border-white/30 rounded-xl font-bold hover:bg-white hover:text-black transition-all">
                JOIN NOW
              </button>
            </div> */}

            {/* Pro */}
            {/* bg-primary  relative shadow-[0_0_50px_rgba(255,59,48,0.3)] scale-105 z-10 */}
            {/* className="glass p-10 rounded-2xl border-white/5 flex flex-col" */}
            
            {pricingData.map((pricing) => (
              <div
                className={` p-10 rounded-2xl border-white/5 flex flex-col relative ${pricing.id===2?"shadow-[0_0_50px_rgba(255,59,48,0.3)]":""} scale-105 z-10 ${
                  pricing.id === 2 ? "bg-red-600" : "glass"
                }`}
                key={pricing.id}
              >
                {pricing.id===2 && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2  bg-white text-primary px-4 py-1 rounded-full text-xs font-bold text-red-500">
                    {pricing.title}
                  </div>
                )}

                <h4 className="font-heading text-3xl mb-2">{pricing.course}</h4>
                <div className="text-4xl font-heading mb-6">
                  {pricing.fee}
                  <span className="text-sm  text-gray-500 font-body">/mo</span>
                </div>
                {/* text-black/50 */}
                {/* text-black */}
                <ul className="space-y-4 mb-10 grow font-semibold">
                  <li className="flex items-center space-x-3">
                    <i data-lucide="check" className="text-white w-5 h-5" />
                    <span>{pricing.description1}</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <i data-lucide="check" className="text-white w-5 h-5" />
                    <span>{pricing.description2}</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <i data-lucide="check" className="text-white w-5 h-5" />
                    <span>{pricing.description3}</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <i data-lucide="check" className="text-white w-5 h-5" />
                    <span>{pricing.description4}</span>
                  </li>
                </ul>
                <button className="w-full py-4 uppercase bg-black text-white rounded-xl font-bold hover:bg-white hover:text-black transition-all">
                  {pricing.buttonLink}
                </button>
              </div>
            ))}

            {/* Elite */}
            {/* <div className="g
            lass p-10 rounded-2xl border-white/5 flex flex-col">
              <h4 className="font-heading text-3xl mb-2">CHAMPION</h4>
              <div className="text-4xl font-heading mb-6">
                $149
                <span className="text-sm text-gray-500 font-body">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 grow">
                <li className="flex items-center space-x-3 text-gray-300">
                  <i data-lucide="check" className="text-primary w-5 h-5" />
                  <span>All Pro Features</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300">
                  <i data-lucide="check" className="text-primary w-5 h-5" />
                  <span>1 Private Session / week</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300">
                  <i data-lucide="check" className="text-primary w-5 h-5" />
                  <span>Custom Diet Plan</span>
                </li>
              </ul>
              <button className="w-full py-4 border border-white/30 rounded-xl font-bold hover:bg-white hover:text-black transition-all">
                JOIN NOW
              </button>
            </div> */}
          </div>
        </div>
      </section>
    </div>
  );
}
