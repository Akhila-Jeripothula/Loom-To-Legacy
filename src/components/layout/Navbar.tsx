import { ShoppingBag, User } from "lucide-react";

const navItems = [
  "Home",
  "Marketplace",
  "Our Weavers",
  "AI Features",
  "Dashboard",
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#1C1715]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <h1
          className="text-4xl font-bold text-[#D4AF37]"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          LoomLink
        </h1>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item, index) => (
            <button
              key={item}
              className={`transition-colors duration-300 ${
                index === 0
                  ? "text-[#D4AF37]"
                  : "text-gray-300 hover:text-[#D4AF37]"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-5">
          <ShoppingBag className="h-5 w-5 cursor-pointer text-gray-300 transition hover:text-[#D4AF37]" />
          <User className="h-5 w-5 cursor-pointer text-gray-300 transition hover:text-[#D4AF37]" />
        </div>
      </div>
    </header>
  );
}