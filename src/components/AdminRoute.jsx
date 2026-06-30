import { Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth()
  const [isAdmin, setIsAdmin] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    if (!user) {
      setIsAdmin(false)
      setChecking(false)
      return
    }

    const checkAdmin = async () => {
      setChecking(true)
      try {
        const docRef = doc(db, 'admins', user.uid)
        const snap = await getDoc(docRef)
        setIsAdmin(!!snap.exists())
      } catch (err) {
        console.error('Admin check failed', err)
        setIsAdmin(false)
      } finally {
        setChecking(false)
      }
    }

    checkAdmin()
  }, [user])

  if (loading || checking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 font-sans">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 text-base font-medium">Tekshirilmoqda...</p>
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />
  if (!isAdmin) return <Navigate to="/" replace />

  return children
}

export default AdminRoute
