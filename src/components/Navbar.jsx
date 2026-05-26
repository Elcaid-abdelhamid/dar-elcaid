export default function Navbar() {
  return (
    <header className="bg-white shadow-md">

      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-[#7a5c2e]">
          DAR ELCAID
        </h1>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-8 text-lg font-medium">

          <li className="cursor-pointer hover:text-[#b58b3d] transition">
            Accueil
          </li>

          <li className="cursor-pointer hover:text-[#b58b3d] transition">
            Boutique
          </li>

          <li className="cursor-pointer hover:text-[#b58b3d] transition">
            À propos
          </li>

          <li className="cursor-pointer hover:text-[#b58b3d] transition">
            Contact
          </li>

        </ul>

        {/* Button */}
        <button className="bg-[#7a5c2e] text-white px-5 py-2 rounded-xl hover:bg-[#5f451f] transition">
          Panier
        </button>

      </nav>

    </header>
  )
}