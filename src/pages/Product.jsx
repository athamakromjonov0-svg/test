import { useParams, useNavigate } from 'react-router-dom'
import { macbooks, notebooks, components, pcbuilds } from '../data/categories'
import { useCart } from '../context/CartContext'

const Product = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, cart, decreaseQty } = useCart()

  const all = [...macbooks, ...notebooks, ...components, ...pcbuilds]
  const product = all.find((p) => p.id === id)
  if (!product) return <div className="full-center">Mahsulot topilmadi</div>

  return (
    <div className="container py-10">
      <button onClick={() => navigate(-1)} className="mb-4 text-sm text-slate-600">◀ Orqaga</button>
      <div className="pro-card p-8">
        <div className="lg:flex lg:gap-8">
          <div className="lg:w-1/2 flex items-center justify-center">
            <img src={product.image} alt={product.title} className="w-full max-h-96 object-contain rounded" />
          </div>

          <div className="lg:flex-1 mt-6 lg:mt-0">
            <h2 className="text-3xl font-extrabold mb-3">{product.title}</h2>
            <div className="text-2xl font-bold text-slate-900 mb-4">${product.price}</div>
            <p className="text-slate-700 mb-6 leading-relaxed">{product.description} — Batafsil texnik xususiyatlari va qo'llab-quvvatlash ma'lumotlari quyida keltirilgan.</p>

            <div className="mb-6">
              <h4 className="font-semibold mb-2">Texnik xususiyatlar</h4>
              <ul className="list-disc pl-5 text-slate-600">
                <li>CPU: Intel/AMD variantlari</li>
                <li>RAM: 8GB / 16GB / 32GB</li>
                <li>Storage: 256GB SSD / 512GB SSD / 1TB</li>
                <li>Warranty: 12 months</li>
              </ul>
            </div>

            <div className="flex gap-3 items-center">
              {cart.find((i) => i.id === product.id) ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => decreaseQty(product.id)} className="px-3 py-2 border rounded">−</button>
                  <div className="px-4 py-2 bg-slate-100 rounded">{cart.find((i) => i.id === product.id).qty}</div>
                  <button onClick={() => addToCart(product)} className="px-3 py-2 border rounded">+</button>
                </div>
              ) : null}
              <button onClick={() => { addToCart(product); navigate('/cart') }} className="px-5 py-3 bg-gradient-to-r from-purple-600 to-violet-500 text-white rounded-md">Savatga o'tish</button>
              <button onClick={() => addToCart(product)} className="px-5 py-3 border rounded-md">Savatga qo'sh</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Product
