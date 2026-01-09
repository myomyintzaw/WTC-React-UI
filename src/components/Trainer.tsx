import type { TrainerData } from "../type/type";

export default function Trainer({
  trainerData
}: {
  trainerData: TrainerData[];
}) {
  return (
    <div>
      {/* Trainers Section */}
      <section
        id="trainers"
        className="py-32 bg-[#050505] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-primary font-bold uppercase tracking-[0.3em] mb-4 text-red-600">
            The Masters
          </h2>
          <h3 className="text-center font-heading text-6xl mb-20 text-white">
            EXPERT COACHES
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* {/* Trainer 1  */}
            {trainerData.map((trainer) => (
              <div className="group text-center" key={trainer.id}>
                <div className="relative mb-6 mx-auto w-64 h-80 overflow-hidden rounded-xl">
                  <img
                    src={trainer.image}
                    alt="Coach Mike"
                    className="w-full h-full object-cover transition-all group-hover:scale-105 group-hover:grayscale-0 grayscale"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="font-heading text-2xl group-hover:text-red-600 transition-colors text-white">
                  {trainer.trainer_name}
                </h4>
                <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                  {trainer.description}
                </p>
                <div className="flex justify-center space-x-4 mt-4 opacity-0 group-hover:opacity-100 transition-all">
                  <a href="#" className="text-gray-400 hover:text-white">
                    <i data-lucide="instagram" className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white">
                    <i data-lucide="twitter" className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}


            {/* {/* Repeat for other trainers with slightly different pics if I had them, but I will mock them * */}
            {/* <div className="group text-center">
                <div className="relative mb-6 mx-auto w-64 h-80 overflow-hidden rounded-xl">
                  <div className="w-full h-full bg-secondary flex items-center justify-center">
                    <i data-lucide="user" className="text-white/10 w-24 h-24" />
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="font-heading text-2xl group-hover:text-primary transition-colors">
                  SARAH "STINGER" LIN
                </h4>
                <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                  Cardio Expert
                </p>
                <div className="flex justify-center space-x-4 mt-4 opacity-0 group-hover:opacity-100 transition-all">
                  <a href="#" className="text-gray-400 hover:text-white">
                    <i data-lucide="instagram" className="w-5 h-5" />
                  </a>
                </div>
              </div> */}

            {/* <div className="group text-center">
                <div className="relative mb-6 mx-auto w-64 h-80 overflow-hidden rounded-xl">
                  <div className="w-full h-full bg-secondary flex items-center justify-center">
                    <i data-lucide="user" className="text-white/10 w-24 h-24" />
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="font-heading text-2xl group-hover:text-primary transition-colors">
                  JOHN "THE TANK" DOE
                </h4>
                <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                  Strength &amp; Conditioning
                </p>
              </div> */}

            {/* <div className="group text-center">
                <div className="relative mb-6 mx-auto w-64 h-80 overflow-hidden rounded-xl">
                  <div className="w-full h-full bg-secondary flex items-center justify-center">
                    <i data-lucide="user" className="text-white/10 w-24 h-24" />
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="font-heading text-2xl group-hover:text-primary transition-colors">
                  MARCO "SNAKE" SILVA
                </h4>
                <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                  Footwork Specialist
                </p>
              </div> */}
          </div>
        </div>
      </section>
    </div>
  );
}
