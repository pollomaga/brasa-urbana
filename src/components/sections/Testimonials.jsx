function Testimonials() {
  const testimonials = [
    "La hamburguesa estaba increíble. Pedí por WhatsApp y llegó rapidísimo.",
    "Excelente atención y comida abundante. Muy recomendable.",
    "La parrilla urbana es tremenda. Sabor casero y muy buena presentación.",
  ];

  return (
    <section className="py-24 bg-[#151515]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-orange-500 font-semibold">Opiniones</p>

          <h2 className="text-4xl font-bold">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((text, index) => (
            <div
              key={index}
              className="bg-black/50 rounded-3xl p-6 border border-white/10"
            >
              <p className="text-orange-400 mb-4">★★★★★</p>

              <p className="text-gray-300">
                “{text}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;