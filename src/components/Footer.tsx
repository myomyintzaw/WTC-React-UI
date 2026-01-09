import type { FooterData } from "../type/type";


export default function Footer({footerData}:{footerData:FooterData}) {
  return (
    <div>

        {/* Footer */}
        <footer className="bg-black border-t border-white/5 pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-8">
                <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg rotate-12 bg-red-500">
                  <i data-lucide="dumbbell" className="text-white -rotate-12" />
                </div>
                <span className="font-heading text-3xl tracking-tighter text-white">
                  IRON <span className="text-primary text-outline text-red-500">FIST</span>
                </span>
              </div>
              <p className="text-gray-500 max-w-sm mb-6">
                {/* Located in the heart of the city, Iron Fist Elite Boxing Club is
                the premier destination for boxing entusiasts. From fitness to
                competition, we cover it all. */}
                {footerData.description}
              </p>

              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 glass flex items-center justify-center rounded-full hover:bg-primary transition-all"
                >
                  <i data-lucide="facebook" className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 glass flex items-center justify-center rounded-full hover:bg-primary transition-all"
                >
                  <i data-lucide="instagram" className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 glass flex items-center justify-center rounded-full hover:bg-primary transition-all"
                >
                  <i data-lucide="twitter" className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h5 className="font-heading text-xl mb-6 text-white">{footerData.title1}</h5>
              <ul className="space-y-4 text-gray-500 font-bold uppercase text-xs tracking-widest">
                <li>
                  <a href="#" className="hover:text-red-500">
                    {footerData.about1}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-500">
                    {footerData.about2}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-500">
                    {footerData.about3}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-500">
                    {footerData.about4}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-heading text-xl mb-6 text-white">CONTACT US</h5>
              <ul className="space-y-4 text-gray-500">
                <li className="flex items-center space-x-3">
                  <i data-lucide="map-pin" className="text-red-500 w-5 h-5" />
                  <span>{footerData.address}</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i data-lucide="phone" className="text-primary w-5 h-5" />
                  <span>{footerData.phone}</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 text-center text-gray-600 text-sm">
            © 2026 IRON FIST ELITE BOXING CLUB. ALL RIGHTS RESERVED.
          </div>
        </footer>

    </div>
  )
}
