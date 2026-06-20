import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  const { cart, addToCart, decreaseQty } = useCart()
  const inCart = cart.find((i) => i.id === product.id)

  return (
    <div className="pro-card overflow-hidden flex flex-col hover:shadow-xl transition transform hover:-translate-y-1">
      <div className="block p-4">
        <div className="h-44 flex items-center justify-center bg-white">
          <img src={product.image} alt={product.title} className="max-h-40 object-contain" />
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-semibold mb-1 text-slate-900">{product.title}</h3>
        <p className="text-sm text-slate-500 mb-4 flex-1">{product.description}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <div className="text-lg font-bold text-slate-900">${product.price}</div>
          <div className="flex items-center gap-2">
            {inCart ? (
              <div className="flex items-center gap-2 border rounded-md px-2 py-1">
                <button onClick={() => decreaseQty(product.id)} className="px-2 py-1 text-lg">−</button>
                <div className="px-3 font-medium">{inCart.qty}</div>
                <button onClick={() => addToCart(product)} className="px-2 py-1 text-lg">+</button>
              </div>
            ) : (
              <button onClick={() => addToCart(product)} className="px-3 py-2 bg-gradient-to-r from-purple-600 to-violet-500 text-white rounded-md">Savatga qo'sh</button>
            )}
            <button onClick={() => navigate(`/product/${product.id}`)} className="px-3 py-2 border rounded-md text-sm">To'liq ma'lumot</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
