import { menuItems } from "../../data/menuItems";

function Menu() {
  return (
    <section id="menu" className="py-24 bg-[#151515]">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-orange-500 font-semibold">
            Nuestro menú
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Los favoritos de la casa
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="bg-black/50 border border-white/10 rounded-3xl p-5 hover:scale-[1.03] transition-all duration-300 shadow-[0_0_40px_rgba(255,115,0,0.08)]"
            >

              <img
                src={item.image}
                alt={item.name}
                className="h-56 w-full object-cover rounded-2xl mb-6"
              />

              <h3 className="text-2xl font-bold mb-3">
                {item.name}
              </h3>

              <p className="text-gray-400 mb-6">
                {item.desc}
              </p>

              <div className="flex justify-between items-center">

                <span className="text-orange-500 text-2xl font-bold">
                  {item.price}
                </span>

                <a
                  href="https://wa.me/59800000000"
                  className="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-full text-sm font-bold"
                >
                  Pedir
                </a>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Menu;