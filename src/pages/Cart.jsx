import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const { cart, removeFromCart, clearCart, total, addToCart, decreaseQty } = useCart()
  const navigate = useNavigate()

  if (cart.length === 0) return (
    <div className="full-center p-6">
      <div className="pro-card p-8 text-center">
        <h2 className="text-xl font-semibold mb-4">Savatcha bo'sh</h2>
        <button onClick={() => navigate('/')} className="px-4 py-2 bg-sky-600 text-white rounded">Do'konga qaytish</button>
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Sizning savatchingiz</h2>
      <div className="bg-white rounded-xl shadow p-4">
        {cart.map((it) => (
          <div key={it.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
            <div className="flex items-center gap-4">
              <img src={it.image} alt={it.title} className="w-16 h-16 object-contain" />
              <div>
                <div className="font-medium">{it.title}</div>
                <div className="text-sm text-slate-500">Unit: ${it.price}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 border rounded-md px-2 py-1">
                <button onClick={() => decreaseQty(it.id)} className="px-2 py-1">−</button>
                <div className="px-3 font-medium">{it.qty}</div>
                <button onClick={() => addToCart(it)} className="px-2 py-1">+</button>
              </div>
              <div className="font-semibold">${(it.price * it.qty).toFixed(2)}</div>
              <button onClick={() => removeFromCart(it.id)} className="text-sm text-red-500">O'chirish</button>
            </div>
          </div>
        ))}

        <div className="mt-4 flex flex-col sm:flex-row items-center sm:justify-between gap-3">
          <div className="text-lg font-semibold">Jami: ${total}</div>
          <div className="flex gap-3">
            <button onClick={() => { clearCart(); navigate('/') }} className="px-3 py-2 border rounded">Bo'shatish</button>
            <button onClick={() => alert("Maqsadli to'lov tashqi servisga bog'liq.")} className="px-3 py-2 bg-emerald-600 text-white rounded">To'lov</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
