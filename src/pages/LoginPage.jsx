import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
  const { loginWithGoogle, user } = useAuth()
  const navigate = useNavigate()

  // Agar foydalanuvchi allaqachon tizimga kirgan bo'lsa (yoki redirectdan qaytgan bo'lsa),
  // uni avtomatik ravishda bosh sahifaga yo'naltiramiz
  useEffect(() => {
    if (user) {
      navigate('/')
    }
  }, [user, navigate])

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle()
      // signInWithRedirect ishlatilganda navigate('/') bu yerda kerak emas,
      // chunki sahifa to'liq Google'ga qayta yuklanadi.
    } catch (error) {
      console.error('Google bilan kirishda xatolik:', error.message)
    }
  }

  return (
    <div className="min-h-screen full-center p-6">
      <div className="w-full max-w-md pro-card p-8">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Xush kelibsiz</h1>
        <p className="text-slate-600 mb-6">Davom etish uchun Google hisobingiz orqali tizimga kiring</p>

        <button 
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 px-6 py-3.5 text-base font-semibold text-slate-900 bg-white border border-slate-200 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
        >
          <img 
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google" 
            className="w-5 h-5" 
          />
          Google bilan kirish
        </button>
        <p className="text-xs text-slate-400 mt-4">A Shop — xavfsiz kirish. Agar sizdan ruxsat so'ralsa, Google ilovasidan tasdiqlang.</p>
      </div>
    </div>
  )
}

export default LoginPage