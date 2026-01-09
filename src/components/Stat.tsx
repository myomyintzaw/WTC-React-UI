import type { StatData } from "../type/type";

export default function Stat({ statData }: { statData: StatData[] }) {
  return (
    <div>
      {/* Stats Section */}
      <section className="py-20 relative bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-red-600">
            
          {statData.map((stat) => (
            <div className="text-center group" key={stat.id}>
              <div className="text-5xl font-heading text-primary mb-2">
                {stat.count}
              </div>
              <div className="text-gray-500 uppercase tracking-widest text-xs font-bold group-hover:text-white transition-colors">
                {stat.title}
              </div>
            </div>
          ))}

          {/* //   <div className="text-center group">
        //     <div className="text-5xl font-heading text-primary mb-2">500+</div>
        //     <div className="text-gray-500 uppercase tracking-widest text-xs font-bold group-hover:text-white transition-colors">
        //       Warriors
        //     </div>
        //   </div>
        //   <div className="text-center group">
        //     <div className="text-5xl font-heading text-primary mb-2">15+</div>
        //     <div className="text-gray-500 uppercase tracking-widest text-xs font-bold group-hover:text-white transition-colors">
        //       Years Exp
        //     </div>
        //   </div>
        //   <div className="text-center group">
        //     <div className="text-5xl font-heading text-primary mb-2">100%</div>
        //     <div className="text-gray-500 uppercase tracking-widest text-xs font-bold group-hover:text-white transition-colors">
        //       Dedication
        //     </div>
        //   </div>  */}
        </div>
      </section>
    </div>
  );
}
