/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { signInWithPopup, signOut, onAuthStateChanged, signInWithRedirect } from 'firebase/auth'
import { auth, googleProvider } from '../firebase/config'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Google bilan kirish: popup-ga harakat qilamiz, agar popup bloklansa redirect-ga o'tamiz
  const loginWithGoogle = () => {
    return signInWithPopup(auth, googleProvider).catch((err) => {
      console.warn('Popup sign-in failed, falling back to redirect:', err)
      return signInWithRedirect(auth, googleProvider)
    })
  }

  // Tizimdan chiqish
  const logout = () => signOut(auth)

  // User holatini doimiy kuzatish (kirgan/chiqqan)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Istalgan komponentda useAuth() orqali user'ga kirish
export const useAuth = () => useContext(AuthContext)
