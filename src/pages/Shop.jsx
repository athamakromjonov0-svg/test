import products from '../data/products'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'

const Shop = () => {
  const { addToCart } = useCart()

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <div className="container py-8">
        
        {/* ================= ZAMONAVIY AKSIYA BANNERI (Uzum Market uslubida) ================= */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 text-white shadow-xl shadow-purple-100 p-8 md:p-12 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 group">
          {/* Orqa fondagi kreativ blur aylanalar */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl pointer-events-none" />

          {/* Banner Matni va Ma'lumotlari */}
          <div className="flex flex-col gap-2 max-w-xl relative z-10 text-center md:text-left">
            <span className="inline-block bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full w-fit mx-auto md:mx-0 border border-white/10 animate-pulse">
              🚀 Premium Hardware & Accessories
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight uppercase leading-none">
              A Shop Katalogi
            </h1>
            <p className="text-purple-100 text-base md:text-lg font-medium mt-1">
              Kompyuterlar, noutbuklar va eng so'nggi aksessuarlar. Har bir mahsulot <span className="text-amber-300 font-extrabold">100% kafolatlangan</span> va sinovdan o'tgan.
            </p>
          </div>

          {/* Banner Ichidagi Qidiruv Tizimi (Chiroyli va ko'zga yaqqol tashlanadigan) */}
          <div className="w-full md:w-2/5 max-w-md relative z-10">
            <div className="relative bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 shadow-2xl">
              <div className="relative flex items-center">
                <input 
                  type="text"
                  placeholder="Mahsulotlarni qidirish..." 
                  className="w-full pl-4 pr-12 py-3.5 rounded-xl border-none bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 font-medium shadow-inner transition-all text-sm md:text-base" 
                />
                <div className="absolute right-4 text-slate-400 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MAHSULOTLAR RO'YXATI (Cardlar qismiga tegilmadi) ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={addToCart} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default Shop