export default function Features() {
  return (

    <section className="bg-[#efe5d4] py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <div className="text-center mb-16">

          <p className="text-[#b58b3d] font-semibold mb-3">
            Pourquoi Nous
          </p>

          <h2 className="text-5xl font-bold text-[#5a421d]">
            Une Qualité Exceptionnelle
          </h2>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* CARD 1 */}
          <div className="bg-white p-10 rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 text-center">

            <div className="text-6xl mb-6">
              🍯
            </div>

            <h3 className="text-2xl font-bold text-[#5a421d] mb-4">
              Produits Naturels
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Des ingrédients authentiques soigneusement sélectionnés
              pour offrir le meilleur du terroir marocain.
            </p>

          </div>

          {/* CARD 2 */}
          <div className="bg-white p-10 rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 text-center">

            <div className="text-6xl mb-6">
              🚚
            </div>

            <h3 className="text-2xl font-bold text-[#5a421d] mb-4">
              Livraison Rapide
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Livraison partout au Maroc avec rapidité
              et sécurité pour vos commandes.
            </p>

          </div>

          {/* CARD 3 */}
          <div className="bg-white p-10 rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 text-center">

            <div className="text-6xl mb-6">
              ⭐
            </div>

            <h3 className="text-2xl font-bold text-[#5a421d] mb-4">
              Qualité Premium
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Une expérience gourmande raffinée avec des produits
              haut de gamme et naturels.
            </p>

          </div>

        </div>

      </div>

    </section>

  )
}