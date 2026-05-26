const products = [
  {
    id: 1,
    name: "Miel Pur",
    price: "120 DH",
    image:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 2,
    name: "Amlou Traditionnel",
    price: "95 DH",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 3,
    name: "Huile d’Argan",
    price: "150 DH",
    image:
      "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 4,
    name: "Coffret Marocain",
    price: "250 DH",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop",
  },
]

export default function Products() {
  return (

    <section className="bg-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <div className="text-center mb-14">

          <p className="text-[#b58b3d] font-semibold mb-3">
            Boutique
          </p>

          <h2 className="text-5xl font-bold text-[#5a421d]">
            Nos Produits
          </h2>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (

            <div
              key={product.id}
              className="bg-[#f8f4ed] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >

              {/* IMAGE */}
              <img
                src={product.image}
                alt={product.name}
                className="h-72 w-full object-cover"
              />

              {/* CONTENT */}
              <div className="p-6">

                <h3 className="text-2xl font-semibold mb-3 text-[#5a421d]">
                  {product.name}
                </h3>

                <p className="text-[#b58b3d] font-bold text-xl mb-5">
                  {product.price}
                </p>

                <button className="w-full bg-[#7a5c2e] text-white py-3 rounded-2xl hover:bg-[#5f451f] transition">

                  Ajouter au panier

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}