
import type { NavLinks } from "../type/type";

// export default function Nav({navLinks}:{navLinks:{name:string,href:string}[]})
export default function Nav({ navLinks }: { navLinks: NavLinks[] }) {
  console.log("navLinks", navLinks);
  return (
    <div>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center glass">
        <div className="flex items-center space-x-2">
          {/* bg-primary */}
          <div className="w-10 h-10 bg-red-600 flex items-center justify-center rounded-lg rotate-12">
            <i data-lucide="dumbbell" className="text-white -rotate-12" />
          </div>
          <span className="font-heading text-2xl text-white tracking-tighter">
            IRON <span className="text-primary text-outline">FIST</span>
          </span>
        </div>

        <div className="hidden text-white md:flex space-x-8 font-semibold uppercase tracking-widest text-xs">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="hover:text-red-600 transition-colors"
            >
              {link.name}
            </a>
          ))}

          {/* <a href="#classes" className="hover:text-primary transition-colors">
            Classes
          </a>
          <a href="#trainers" className="hover:text-primary transition-colors">
            Trainers
          </a>
          <a href="#pricing" className="hover:text-primary transition-colors">
            Membership
          </a>
          <a href="#shop" className="hover:text-primary transition-colors">
            Shop
          </a> */}
        </div>
        <button className="bg-primary bg-amber-400 text-white hover:bg-red-600 px-6 py-2 rounded-full font-bold uppercase text-sm transition-all hover:scale-105 active:scale-95">
          Book Trial
        </button>
      </nav>
    </div>
  );
}
