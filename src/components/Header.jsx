import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const Header = () => {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const { cart, lastAction } = useCart()
  const location = useLocation()

  // hide header on login page
  if (location.pathname === '/login') return null

  return (
    <header className="w-full bg-white/95 backdrop-blur-sm border-b fixed top-0 left-0 right-0 z-50 shadow-sm">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">A Shop</Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm text-slate-600 hover:text-slate-900">Do'kon</Link>
            <Link to="/category/macbooks" className="text-sm text-slate-600 hover:text-slate-900">MacBooklar</Link>
            <Link to="/category/notebooks" className="text-sm text-slate-600 hover:text-slate-900">Noutbuklar</Link>
            <Link to="/category/components" className="text-sm text-slate-600 hover:text-slate-900">Komponentlar</Link>
            <Link to="/category/pcbuilds" className="text-sm text-slate-600 hover:text-slate-900">PC Buildlar</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="hidden md:inline-flex items-center gap-2 text-sm text-slate-600">Savatcha <span className="inline-block bg-slate-100 text-slate-700 px-2 py-0.5 rounded">{cart.length}</span></Link>
          {/* last action flash */}
          {lastAction && (
            <div className="hidden md:inline-flex items-center ml-3">
              <div className="px-3 py-1 bg-gradient-to-r from-purple-50 to-violet-50 text-violet-700 rounded-full text-sm shadow">{lastAction}</div>
            </div>
          )}

          {user ? (
            <div className="hidden md:flex items-center gap-3">
              {user.photoURL ? (
                <img src={user.photoURL} alt="u" className="w-9 h-9 rounded-full object-cover border" />
              ) : (
                <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-sm text-slate-600">U</div>
              )}
              <div className="text-sm text-slate-700">{user.displayName || user.email}</div>
              <button onClick={async () => { await logout() }} className="text-sm text-rose-600 hover:underline">Chiqish</button>
            </div>
          ) : (
            <Link to="/login" className="hidden md:inline-flex text-sm text-slate-700 bg-slate-100 px-3 py-1 rounded hover:bg-slate-200">Kirish</Link>
          )}

          {/* Mobile menu button */}
          <button className="md:hidden p-2 rounded-md bg-white border" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="p-4 space-y-3">
            <Link to="/" onClick={() => setOpen(false)} className="block">Do'kon</Link>
            <Link to="/category/macbooks" onClick={() => setOpen(false)} className="block">MacBooklar</Link>
            <Link to="/category/notebooks" onClick={() => setOpen(false)} className="block">Noutbuklar</Link>
            <Link to="/category/components" onClick={() => setOpen(false)} className="block">Komponentlar</Link>
            <Link to="/category/pcbuilds" onClick={() => setOpen(false)} className="block">PC Buildlar</Link>
            <Link to="/cart" onClick={() => setOpen(false)} className="block">Savatcha ({cart.length})</Link>
            {user ? (
              <div className="pt-3 border-t">
                <div className="flex items-center gap-3">
                  {user.photoURL ? <img src={user.photoURL} alt="u" className="w-10 h-10 rounded-full" /> : <div className="w-10 h-10 rounded-full bg-slate-200" />}
                  <div>
                    <div className="font-semibold">{user.displayName || user.email}</div>
                    <button onClick={async () => { await logout(); setOpen(false) }} className="text-sm text-rose-600">Chiqish</button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="block pt-3 border-t">Kirish</Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
