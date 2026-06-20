import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
// import ProductCard from '../components/ProductCard'
// import { macbooks, notebooks, components } from '../data/categories'
// import { useCart } from '../context/CartContext'

const HomePage = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div>
      <div className="pro-card mb-8">
        <div className="container p-12 flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-4xl font-extrabold mb-4">A Shop — Sizning ishonchli kompyuter do'koningiz</h1>
            <p className="text-lg text-slate-700 mb-6">A Shop — MacBooklar, noutbuklar, kompyuter komponentlari va tayyor yig'ishlar bo'yicha yetakchi. Biz professional maslahat, kafolat va tez yetkazib berishni taklif etamiz.</p>
            <ul className="list-disc pl-5 text-slate-600 space-y-2">
              <li>Asus TUF, Dell, Lenovo va Apple brendlarida keng tanlov</li>
              <li>Komponentlar: GPU, CPU, Motherboard, SSD, RAM va boshqalar</li>
              <li>PC build xizmatlari — sizga mos konfiguratsiyani yig'ib beramiz</li>
              <li>Huquqiy kafolat va 14 kunlik qaytarish</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <button onClick={() => navigate('/category/macbooks')} className="btn-primary">MacBooklarni ko'rish</button>
              <button onClick={() => navigate('/category/notebooks')} className="px-4 py-2 border rounded">Noutbuklar</button>
            </div>
          </div>
          <div className="w-full lg:w-1/3">
            <img src="https://via.placeholder.com/600x380?text=A+Shop+Main+Banner" alt="main banner" className="w-full rounded-xl object-cover" />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="pro-card p-6">
          <h2 className="text-2xl font-bold mb-3">Do'kon haqida batafsil</h2>
          <p className="text-slate-600 mb-4">A Shop — professional mijozlarga yo'naltirilgan do'kon. Bizdagi mahsulotlar yuqori sifatli va kafolatlangan. Mutaxassislarimiz bilan bepul maslahat oling: qaysi konfiguratsiya sizning vazifalaringiz uchun eng mos kelishini aniqlashda yordam beramiz. Mahsulotlarimizni onlayn buyurtma qiling yoki do'konga tashrif buyuring.</p>
          <h3 className="text-lg font-semibold mt-4">Nima uchun bizni tanlash kerak?</h3>
          <ul className="list-disc pl-5 text-slate-600 mt-2">
            <li>Qo'llab-quvvatlash va xizmat ko'rsatish</li>
            <li>Tez yetkazib berish</li>
            <li>Original brendlar va kafolat</li>
            <li>Qulay to'lov usullari</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default HomePage