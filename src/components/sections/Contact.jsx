function Contact() {
  return (
    <section id="contacto" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-6 text-orange-500">
          Contacto
        </h2>

        <p className="text-gray-300 mb-4">
          Montevideo, Uruguay
        </p>

        <p className="text-gray-300 mb-4">
          +598 00 000 000
        </p>

        <a
          href="https://wa.me/59800000000"
          className="inline-block bg-orange-600 hover:bg-orange-700 px-6 py-3 rounded-full font-bold"
        >
          Pedir por WhatsApp
        </a>
      </div>
    </section>
  );
}

export default Contact;