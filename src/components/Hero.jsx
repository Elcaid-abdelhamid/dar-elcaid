import heroImage from "../assets/hero.png"

export default function Hero() {
  return (

    <section className="bg-[#f8f4ed] min-h-screen flex items-center">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div>

          <p className="text-[#b58b3d] font-semibold mb-4 text-lg">
            Produits Naturels du Maroc
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-[#5a421d] mb-6">

            Les Saveurs
            <span className="block text-[#b58b3d]">
              Authentiques
            </span>

          </h1>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">

            Découvrez notre sélection premium de miel,
            amlou et produits naturels marocains.

          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 flex-wrap">

            <button className="bg-[#7a5c2e] text-white px-8 py-4 rounded-2xl hover:bg-[#5f451f] transition duration-300">

              Acheter maintenant

            </button>

            <button className="border-2 border-[#7a5c2e] text-[#7a5c2e] px-8 py-4 rounded-2xl hover:bg-[#7a5c2e] hover:text-white transition duration-300">

              Découvrir

            </button>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div>

          <img
            src={heroImage}
            alt="DAR ELCAID"
            className="w-full rounded-3xl shadow-2xl object-cover"
          />

        </div>

      </div>

    </section>

  )
}