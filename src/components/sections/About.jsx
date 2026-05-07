function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="rounded-3xl bg-gradient-to-br from-orange-800 to-black h-80 flex items-center justify-center text-8xl">
          🔥
        </div>

        <div>
          <p className="text-orange-500 font-semibold mb-3">Sobre nosotros</p>
          <h2 className="text-4xl font-bold mb-6">
            Cocina con fuego, identidad y sabor real.
          </h2>
          <p className="text-gray-300 mb-6">
            Brasa Urbana nace para unir lo mejor de la parrilla tradicional con
            la comodidad de la comida urbana. Usamos ingredientes frescos,
            recetas caseras y una atención rápida para pedidos y reservas.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;