import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()

  // Agar Firebase ma'lumotlarni yuklayotgan bo'lsa, spinner ko'rsatiladi
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 font-sans">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 text-base font-medium">Yuklanmoqda...</p>
      </div>
    )
  }

  // Foydalanuvchi tizimga kirmagan bo'lsa, login sahifasiga o'tkazadi
  if (!user) return <Navigate to="/login" replace />

  // Tizimga kirgan bo'lsa, sahifaning o'zini (children) ko'rsatadi
  return children
}

export default ProtectedRoute