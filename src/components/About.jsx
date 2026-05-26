import aboutImage from "../assets/hero.png"

export default function About() {
  return (

    <section className="bg-white py-24">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* IMAGE */}
        <div>

          <img
            src={aboutImage}
            alt="DAR ELCAID"
            className="rounded-3xl shadow-2xl w-full object-cover"
          />

        </div>

        {/* CONTENT */}
        <div>

          <p className="text-[#b58b3d] font-semibold mb-4 text-lg">
            Notre Histoire
          </p>

          <h2 className="text-5xl font-bold text-[#5a421d] leading-tight mb-8">

            L’Authenticité
            du Maroc dans
            chaque produit

          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">

            DAR ELCAID propose des produits naturels inspirés
            des traditions marocaines. Notre mission est
            d’offrir une qualité premium avec des ingrédients
            soigneusement sélectionnés.

          </p>

          <p className="text-gray-600 text-lg leading-relaxed mb-10">

            Chaque produit reflète le savoir-faire marocain,
            la pureté des ingrédients et l’amour des saveurs authentiques.

          </p>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6">

            <div>

              <h3 className="text-4xl font-bold text-[#7a5c2e] mb-2">
                10+
              </h3>

              <p className="text-gray-600">
                Produits
              </p>

            </div>

            <div>

              <h3 className="text-4xl font-bold text-[#7a5c2e] mb-2">
                500+
              </h3>

              <p className="text-gray-600">
                Clients
              </p>

            </div>

            <div>

              <h3 className="text-4xl font-bold text-[#7a5c2e] mb-2">
                100%
              </h3>

              <p className="text-gray-600">
                Naturel
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  )
}