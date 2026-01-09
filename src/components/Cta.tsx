
export default function Cta() {
  return (
    <div>
                {/* // CTA Section   bg-emerald-700 bg-green-700*/}
        <section className="py-24 bg-primary relative overflow-hidden bg-red-500 ">
          <div className="absolute -right-20 -bottom-20 rotate-12 opacity-10">
            <i data-lucide="skull" className="w-96 h-96" />
          </div>
          <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between">
            <h3 className="font-heading text-5xl md:text-7xl mb-8 md:mb-0 text-shadow-white text-white">
              FIRST SESSION IS
              <br />
              ABSOLUTELY <span className="text-black">FREE.</span>
            </h3>
            <button className="bg-black text-white px-12 py-5 font-bold rounded-full text-xl hover:bg-white hover:text-black transition-all shadow-2xl">
              GET STARTED NOW
            </button>
          </div>
        </section>

    </div>
  )
}
