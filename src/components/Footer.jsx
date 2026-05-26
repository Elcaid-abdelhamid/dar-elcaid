export default function Footer() {
  return (

    <footer className="bg-[#5a421d] text-white pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6">

        {/* TOP */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* BRAND */}
          <div>

            <h2 className="text-3xl font-bold mb-5">
              DAR ELCAID
            </h2>

            <p className="text-gray-300 leading-relaxed">

              Découvrez les saveurs authentiques du Maroc
              avec notre sélection premium de produits naturels.

            </p>

          </div>

          {/* LINKS */}
          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Navigation
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li className="hover:text-white cursor-pointer transition">
                Accueil
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Boutique
              </li>

              <li className="hover:text-white cursor-pointer transition">
                À propos
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Contact
              </li>

            </ul>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Contact
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>
                📞 +212 6 00 00 00 00
              </li>

              <li>
                ✉️ contact@darelcaid.ma
              </li>

              <li>
                📍 Maroc
              </li>

            </ul>

          </div>

          {/* SOCIAL */}
          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Réseaux
            </h3>

            <div className="flex gap-4 text-3xl">

              <span className="hover:scale-110 cursor-pointer transition">
                📘
              </span>

              <span className="hover:scale-110 cursor-pointer transition">
                📷
              </span>

              <span className="hover:scale-110 cursor-pointer transition">
                💬
              </span>

              <span className="hover:scale-110 cursor-pointer transition">
                🎵
              </span>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-500 pt-8 text-center text-gray-300">

          <p>
            © 2026 DAR ELCAID — Tous droits réservés.
          </p>

        </div>

      </div>

    </footer>

  )
}