import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Inicio", href: "#inicio" },
    { name: "Menú", href: "#menu" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-orange-500">Brasa Urbana</h1>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          {links.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-orange-500">
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="https://wa.me/59800000000"
          className="hidden md:inline-block bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-full text-sm font-semibold"
        >
          Pedir ahora
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-3xl text-white"
        >
          {isOpen ? "×" : "☰"}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black border-t border-white/10 px-6 py-6">
          <div className="flex flex-col gap-5 text-gray-300">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:text-orange-500 text-lg"
              >
                {link.name}
              </a>
            ))}

            <a
              href="https://wa.me/59800000000"
              className="bg-orange-600 hover:bg-orange-700 px-5 py-3 rounded-full text-center font-bold"
            >
              Pedir ahora
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;