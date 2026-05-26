export default function Contact() {
  return (

    <section className="bg-[#f8f4ed] py-24">

      <div className="max-w-5xl mx-auto px-6">

        {/* TITLE */}
        <div className="text-center mb-16">

          <p className="text-[#b58b3d] font-semibold mb-3">
            Contact
          </p>

          <h2 className="text-5xl font-bold text-[#5a421d] mb-6">
            Contactez-Nous
          </h2>

          <p className="text-gray-600 text-lg">
            Une question ? Une commande ?
            Nous sommes disponibles pour vous aider.
          </p>

        </div>

        {/* FORM */}
        <div className="bg-white rounded-3xl shadow-xl p-10">

          <form className="space-y-6">

            {/* NAME */}
            <div>

              <label className="block mb-2 font-medium text-[#5a421d]">
                Nom
              </label>

              <input
                type="text"
                placeholder="Votre nom"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-[#7a5c2e]"
              />

            </div>

            {/* EMAIL */}
            <div>

              <label className="block mb-2 font-medium text-[#5a421d]">
                Email
              </label>

              <input
                type="email"
                placeholder="Votre email"
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-[#7a5c2e]"
              />

            </div>

            {/* MESSAGE */}
            <div>

              <label className="block mb-2 font-medium text-[#5a421d]">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Votre message..."
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-[#7a5c2e]"
              ></textarea>

            </div>

            {/* BUTTON */}
            <button className="w-full bg-[#7a5c2e] text-white py-4 rounded-2xl hover:bg-[#5f451f] transition duration-300">

              Envoyer le message

            </button>

          </form>

        </div>

        {/* CONTACT INFO */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {/* PHONE */}
          <div className="bg-white p-8 rounded-3xl shadow-md text-center">

            <div className="text-5xl mb-4">
              📞
            </div>

            <h3 className="text-2xl font-bold text-[#5a421d] mb-3">
              Téléphone
            </h3>

            <p className="text-gray-600">
              +212 6 00 00 00 00
            </p>

          </div>

          {/* EMAIL */}
          <div className="bg-white p-8 rounded-3xl shadow-md text-center">

            <div className="text-5xl mb-4">
              ✉️
            </div>

            <h3 className="text-2xl font-bold text-[#5a421d] mb-3">
              Email
            </h3>

            <p className="text-gray-600">
              contact@darelcaid.ma
            </p>

          </div>

          {/* WHATSAPP */}
          <div className="bg-white p-8 rounded-3xl shadow-md text-center">

            <div className="text-5xl mb-4">
              💬
            </div>

            <h3 className="text-2xl font-bold text-[#5a421d] mb-3">
              WhatsApp
            </h3>

            <p className="text-gray-600">
              Disponible 24/7
            </p>

          </div>

        </div>

      </div>

    </section>

  )
}