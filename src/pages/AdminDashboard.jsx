import { useEffect, useState } from 'react'
import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'

const AdminDashboard = () => {
  const { user } = useAuth()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ title: '', price: '', image: '', description: '', category: '' })

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const prodSnap = await getDocs(collection(db, 'products'))
        setProducts(prodSnap.docs.map(d => ({ id: d.id, ...d.data() })))

        const catSnap = await getDocs(collection(db, 'categories'))
        setCategories(catSnap.docs.map(d => ({ id: d.id, ...d.data() })))
      } catch (err) {
        console.error('Fetch failed', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const validateImage = async (url) => {
    if (!url) return false
    try {
      const res = await axios.get(url, { responseType: 'blob', timeout: 5000 })
      return res.status === 200 && res.data.type.startsWith('image')
    } catch (err) {
      return false
    }
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    const ok = await validateImage(form.image)
    if (!ok) {
      alert('Rasm URL yaroqsiz yoki CORS cheklovlari tufayli tekshirish amalga oshmadi.')
    }
    try {
      const newDoc = await addDoc(collection(db, 'products'), {
        title: form.title,
        price: Number(form.price) || 0,
        image: form.image,
        description: form.description,
        category: form.category || 'uncategorized',
        createdBy: user?.uid || null,
        createdAt: new Date()
      })
      setProducts(p => [{ id: newDoc.id, title: form.title, price: Number(form.price), image: form.image, description: form.description, category: form.category }, ...p])
      setForm({ title: '', price: '', image: '', description: '', category: '' })
    } catch (err) {
      console.error('Add product failed', err)
      alert('Mahsulot qo\'shishda xatolik')
    }
  }

  const handleDeleteProduct = async (id) => {
    if (!confirm('Haqiqatan ham o\'chirmoqchimisiz?')) return
    try {
      await deleteDoc(doc(db, 'products', id))
      setProducts(p => p.filter(x => x.id !== id))
    } catch (err) {
      console.error('Delete failed', err)
    }
  }

  const handleUpdateProduct = async (id, updates) => {
    try {
      const docRef = doc(db, 'products', id)
      await updateDoc(docRef, updates)
      setProducts(p => p.map(item => (item.id === id ? { ...item, ...updates } : item)))
    } catch (err) {
      console.error('Update failed', err)
    }
  }

  const handleAddCategory = async (e) => {
    e.preventDefault()
    const title = form.category
    if (!title) return
    try {
      const newDoc = await addDoc(collection(db, 'categories'), { title })
      setCategories(c => [{ id: newDoc.id, title }, ...c])
      setForm(f => ({ ...f, category: '' }))
    } catch (err) {
      console.error('Add category failed', err)
    }
  }

  if (loading) return <div className="p-8">Yuklanmoqda...</div>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Yangi mahsulot qo'shish</h2>
        <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl">
          <input placeholder="Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="p-2 border" />
          <input placeholder="Price" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="p-2 border" />
          <input placeholder="Image URL" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} className="p-2 border col-span-2" />
          <textarea placeholder="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="p-2 border col-span-2" />
          <input placeholder="Category" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="p-2 border" />
          <div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded">Qo'shish</button>
          </div>
        </form>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Kategoriyalar</h2>
        <form onSubmit={handleAddCategory} className="flex gap-2 mb-4">
          <input placeholder="Yangi kategoriya" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="p-2 border" />
          <button className="px-3 py-1 bg-green-600 text-white rounded">Qo'sh</button>
        </form>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map(cat => (
            <div key={cat.id} className="p-3 border rounded">
              <div className="font-medium">{cat.title}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Mahsulotlar</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map(prod => (
            <div key={prod.id} className="border rounded p-3">
              <img src={prod.image} alt={prod.title} className="h-40 w-full object-cover mb-2" />
              <div className="font-bold">{prod.title}</div>
              <div className="text-sm text-slate-600">{prod.description}</div>
              <div className="mt-2 flex gap-2">
                <button onClick={() => {
                  const newPrice = prompt('Yangi narx:', prod.price)
                  if (newPrice != null) handleUpdateProduct(prod.id, { price: Number(newPrice) })
                }} className="px-3 py-1 bg-yellow-500 text-white rounded">Tahrirlash</button>
                <button onClick={() => handleDeleteProduct(prod.id)} className="px-3 py-1 bg-red-600 text-white rounded">O'chirish</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AdminDashboard
