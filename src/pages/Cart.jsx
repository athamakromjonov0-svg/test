import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const { cart, removeFromCart, clearCart, total, addToCart, decreaseQty } = useCart()
  const navigate = useNavigate()

  // ================= SAVATCHA BO'SH BO'LGANDAGI PREMIUMPAGE =================
  if (cart.length === 0) return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 bg-slate-50 font-sans">
      <div className="bg-white p-10 rounded-3xl shadow-xl shadow-slate-100 text-center max-w-md w-full border border-slate-100 flex flex-col items-center gap-5">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-3xl animate-bounce">
          🛒
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800 mb-2">Savatchangiz bo'sh</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Hozircha savatchangizga hech narsa qo'shmadingiz. Do'konimizdan eng sara mahsulotlarni topishingiz mumkin.
          </p>
        </div>
        <button 
          onClick={() => navigate('/')} 
          className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 active:scale-95 transition-all duration-200"
        >
          Xarid qilishni boshlash
        </button>
      </div>
    </div>
  )

  return (
    <div className="bg-slate-50 min-h-screen font-sans py-10">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-8">
          Sizning savatchingiz 
          <span className="text-sm font-semibold text-slate-400 ml-3 bg-slate-200/60 px-2.5 py-1 rounded-full">
            {cart.reduce((acc, item) => acc + item.qty, 0)} ta mahsulot
          </span>
        </h2>
        
        {/* Ikki ustunli professional Grid maketi */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* CHAP USTUN: MAHSULOTLAR RO'YXATI */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 divide-y divide-slate-100">
              {cart.map((it) => (
                <div key={it.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-5 first:pt-0 last:pb-0 gap-4">
                  
                  {/* Mahsulot rasmi va matnlari */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div className="w-20 h-20 bg-slate-50 rounded-2xl p-2 border border-slate-100 flex items-center justify-center flex-shrink-0">
                      <img src={it.image} alt={it.title} className="w-full h-full object-contain transform hover:scale-110 transition-transform duration-200" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-base md:text-lg leading-snug line-clamp-1">{it.title}</h3>
                      <p className="text-sm font-semibold text-slate-400 mt-0.5">Donasi: ${it.price}</p>
                    </div>
                  </div>

                  {/* Miqdor boshqaruvi va o'chirish tugmalari */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0">
                    {/* Plus-Minus counter */}
                    <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1 shadow-inner">
                      <button 
                        onClick={() => decreaseQty(it.id)} 
                        className="w-8 h-8 flex items-center justify-center font-bold text-slate-600 hover:bg-white hover:text-purple-600 rounded-lg active:scale-90 transition-all"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-bold text-slate-800 text-sm">{it.qty}</span>
                      <button 
                        onClick={() => addToCart(it)} 
                        className="w-8 h-8 flex items-center justify-center font-bold text-slate-600 hover:bg-white hover:text-purple-600 rounded-lg active:scale-90 transition-all"
                      >
                        +
                      </button>
                    </div>

                    {/* Yakuniy narx va o'chirish trash-button */}
                    <div className="text-right flex items-center gap-4">
                      <div className="font-black text-slate-900 text-lg">${(it.price * it.qty).toFixed(2)}</div>
                      <button 
                        onClick={() => removeFromCart(it.id)} 
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        title="O'chirish"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Savatchani tozalash qo'shimcha pastki tugmasi */}
            <button 
              onClick={() => { clearCart(); navigate('/') }} 
              className="text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors w-fit px-2 py-1"
            >
              🗑️ Savatchani butunlay bo'shatish
            </button>
          </div>

          {/* O'NG USTUN: BUYURTMA HISOBI (STICKY SUMMARY CARD) */}
          <div className="lg:col-span-1 lg:sticky lg:top-6">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex flex-col gap-5">
              <h3 className="font-bold text-lg text-slate-900 border-b border-slate-100 pb-3">Buyurtma tafsiloti</h3>
              
              <div className="flex flex-col gap-3 text-sm font-medium text-slate-500">
                <div className="flex justify-between">
                  <span>Mahsulotlar narxi</span>
                  <span className="text-slate-800 font-semibold">${total}</span>
                </div>
                <div className="flex justify-between">
                  <span>Yetkazib berish</span>
                  <span className="text-emerald-500 font-bold">Bepul</span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <span className="font-bold text-slate-800 text-base">Umumiy qiymat:</span>
                <span className="font-black text-2xl text-purple-600">${total}</span>
              </div>

              <div className="flex flex-col gap-2.5 mt-2">
                <button 
                  onClick={() => alert("Maqsadli to'lov tashqi servisga bog'liq.")} 
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-lg shadow-indigo-500/10 active:scale-95 transition-all duration-200 text-base"
                >
                  To'lov sahifasiga o'tish
                </button>
                <button 
                  onClick={() => navigate('/')} 
                  className="w-full py-3.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-2xl border border-slate-200 transition-all text-sm"
                >
                  Xaridni davom ettirish
                </button>             </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
} 



export default Cart