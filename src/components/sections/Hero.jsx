import { motion } from "framer-motion";
import heroBurger from "../../assets/images/hero-burger.jpg";

function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center pt-24 bg-gradient-to-br from-black via-[#151515] to-[#2a1205]"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* TEXTO IZQUIERDA */}
        <motion.div
  initial={{ opacity: 0, x: -50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
>
          <p className="text-orange-500 font-semibold mb-4 tracking-wide uppercase">
            Hamburguesas • Parrilla • Comida urbana
          </p>

          <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            El sabor de la brasa, directo a tu mesa.
          </h2>

          <p className="text-gray-300 text-lg mb-8 max-w-xl leading-relaxed">
            En Brasa Urbana combinamos fuego, sabor artesanal y pedidos rápidos
            por WhatsApp para que disfrutes una experiencia única.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#menu"
              className="bg-orange-600 hover:bg-orange-700 px-8 py-4 rounded-full font-bold text-center transition-all duration-300"
            >
              Ver menú
            </a>

            <a
              href="https://wa.me/59800000000"
              className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-full font-bold text-center transition-all duration-300"
            >
              Pedir por WhatsApp
            </a>
          </div>
        </motion.div>

        {/* IMAGEN DERECHA */}
        <div className="relative">

          {/* Glow naranja */}
          <div className="absolute -inset-4 bg-orange-600/20 blur-3xl rounded-full" />

          {/* Imagen */}
          <img
            src={heroBurger}
            alt="Hamburguesa Brasa Urbana"
            className="relative rounded-3xl shadow-2xl object-cover h-[320px] md:h-[500px] w-full"
          />

          {/* Overlay oscuro */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-3xl" />
        </div>
      </div>
    </section>
  );
}

export default Hero;