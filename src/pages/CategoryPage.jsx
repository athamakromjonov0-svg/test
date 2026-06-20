import { useParams } from 'react-router-dom'
import { macbooks, notebooks, components, pcbuilds } from '../data/categories'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'

const map = {
  macbooks,
  notebooks,
  components,
  pcbuilds,
}

const pretty = {
  macbooks: 'MacBooklar',
  notebooks: 'Noutbuklar',
  components: 'Komponentlar',
  pcbuilds: 'PC Buildlar',
}

const CategoryPage = () => {
  const { category } = useParams()
  const items = map[category] || []
  const { addToCart } = useCart()

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-extrabold mb-6">{pretty[category] || 'Mahsulotlar'}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={addToCart} />
        ))}
      </div>
    </div>
  )
}

export default CategoryPage
