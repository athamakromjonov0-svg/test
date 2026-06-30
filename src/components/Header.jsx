import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const Header = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const { user, logout } = useAuth()
  const { cart, lastAction } = useCart()
  const location = useLocation()

  // Sahifa pastga aylantirilganda headerga soya va effekt berish
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Login sahifasida headerni butunlay yashirish
  if (location.pathname === '/login') return null

  // Savatchadagi umumiy mahsulotlar soni
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0)

  return (
    <>
      <header className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-slate-100 py-2' 
          : 'bg-white border-b border-slate-100 py-4'
      }`}>
        
        {/* ================= XABARLAR / FLASH NOTIFICATION SYSTEM ================= */}
        {lastAction && (
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 z-50 animate-fade-in-down">
            <div className="px-5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-indigo-500/20 flex items-center gap-2">
              <span className="animate-ping w-2 h-2 bg-amber-400 rounded-full" />
              {lastAction}
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* LOGOTIP */}
            <div className="flex items-center gap-8 flex-shrink-0">
              <Link to="/" className="relative group flex items-center gap-2">
                <span className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md shadow-indigo-500/20 group-hover:rotate-6 transition-transform">
                  A
                </span>
                <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent">
                  Shop
                </span>
              </Link>

              {/* ISH STOLI NAVIGATSIYASI (DESKTOP NAV) */}
              <nav className="hidden lg:flex items-center gap-1 font-semibold text-sm">
                <Link 
                  to="/" 
                  className={`px-4 py-2 rounded-xl transition-all ${
                    location.pathname === '/' 
                      ? 'bg-slate-100 text-slate-900' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Do'kon
                </Link>
                <Link 
                  to="/category/macbooks" 
                  className={`px-4 py-2 rounded-xl transition-all ${
                    location.pathname === '/category/macbooks' 
                      ? 'bg-purple-50 text-purple-700' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  MacBooklar
                </Link>
                <Link 
                  to="/category/notebooks" 
                  className={`px-4 py-2 rounded-xl transition-all ${
                    location.pathname === '/category/notebooks' 
                      ? 'bg-purple-50 text-purple-700' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Noutbuklar
                </Link>
                <Link 
                  to="/category/components" 
                  className={`px-4 py-2 rounded-xl transition-all ${
                    location.pathname === '/category/components' 
                      ? 'bg-purple-50 text-purple-700' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Komponentlar
                </Link>
                <Link 
                  to="/category/pcbuilds" 
                  className={`px-4 py-2 rounded-xl transition-all ${
                    location.pathname === '/category/pcbuilds' 
                      ? 'bg-purple-50 text-purple-700' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  PC Buildlar
                </Link>
              </nav>
            </div>

            {/* O'NG TOMON: SAVATCHA VA FOYDALANUVCHI PROFILI */}
            <div className="flex items-center gap-3">
              
              {/* DESKTOP SAVATCHA TUGMASI */}
              <Link 
                to="/cart" 
                className="relative hidden sm:flex items-center gap-2.5 px-4 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold text-sm text-slate-700 transition-all border border-slate-200/60"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Savatcha</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs px-2 py-0.5 rounded-full shadow-md animate-scale-up">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* USER ACC / PROFILE DROPDOWN */}
              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded-xl border border-transparent hover:border-slate-200/60 transition-all focus:outline-none"
                  >
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="User Avatar" className="w-8 h-8 rounded-lg object-cover border border-slate-200" />
                    ) : (
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center font-bold text-white text-sm">
                        {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
                      </div>
                    )}
                    <span className="hidden md:block text-sm font-bold text-slate-700 max-w-[120px] truncate">
                      {user.displayName || user.email}
                    </span>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 text-slate-400 transition-transform hidden md:block ${showProfileMenu ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* DESKTOP PROFILE MENU DROPDOWN LIST */}
                  {showProfileMenu && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)} />
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-20 origin-top-right transition-all">
                        <div className="px-4 py-3 border-b border-slate-50">
                          <p className="text-xs text-slate-400 font-medium">Tizimga kirilgan:</p>
                          <p className="text-sm font-bold text-slate-800 truncate">{user.displayName || 'Foydalanuvchi'}</p>
                          <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        </div>
                        <button 
                          onClick={async () => {
                            setShowProfileMenu(false);
                            await logout();
                          }}
                          className="w-full text-left mt-1 px-4 py-2.5 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors flex items-center gap-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                          </svg>
                          Tizimdan chiqish
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link 
                  to="/login" 
                  className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-95"
                >
                  Kirish
                </Link>
              )}

              {/* MOBILE MENU INTERACTIVE TOGGLE BUTTON */}
              <button 
                className={`lg:hidden p-2.5 rounded-xl border transition-all ${
                  open ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-200 text-slate-700'
                }`}
                onClick={() => setOpen((v) => !v)} 
                aria-label="Toggle menu"
              >
                {open ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M6 18L18 6M6 6l12 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* ================= HAMMASINI QAMRAB OLGAN MOBIL MENYU (MOBILE MENU) ================= */}
        {open && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl overflow-y-auto max-h-[calc(100vh-80px)] animate-fade-in">
            <div className="p-4 flex flex-col gap-2 font-bold text-base text-slate-700">
              
              {/* Havolalar */}
              <Link to="/" onClick={() => setOpen(false)} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all">
                <span>🏠 Do'kon Bosh Sahifasi</span>
                <span className="text-slate-300">→</span>
              </Link>
              <Link to="/category/macbooks" onClick={() => setOpen(false)} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all">
                <span>💻 MacBooklar</span>
                <span className="text-slate-300">→</span>
              </Link>
              <Link to="/category/notebooks" onClick={() => setOpen(false)} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all">
                <span>💻 Noutbuklar</span>
                <span className="text-slate-300">→</span>
              </Link>
              <Link to="/category/components" onClick={() => setOpen(false)} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all">
                <span>⚙️ Komponentlar</span>
                <span className="text-slate-300">→</span>
              </Link>
              <Link to="/category/pcbuilds" onClick={() => setOpen(false)} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all">
                <span>🖥️ PC Buildlar</span>
                <span className="text-slate-300">→</span>
              </Link>
              
              {/* Mobil Savatcha */}
              <Link to="/cart" onClick={() => setOpen(false)} className="flex items-center justify-between p-3 bg-purple-50 text-purple-700 rounded-xl transition-all mt-2">
                <div className="flex items-center gap-2">
                  <span>🛒 Savatchangiz</span>
                </div>
                <span className="bg-purple-600 text-white px-2.5 py-0.5 rounded-full text-xs font-black">
                  {totalItems} ta mahsulot
                </span>
              </Link>

              {/* Mobil Foydalanuvchi Profili bloki */}
              <div className="mt-4 pt-4 border-t border-slate-100">
                {user ? (
                  <div className="bg-slate-50 p-4 rounded-2xl flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt="User Avatar" className="w-11 h-11 rounded-xl object-cover border border-slate-200" />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white font-black">
                          {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
                        </div>
                      )}
                      <div className="overflow-hidden">
                        <div className="text-slate-800 font-extrabold truncate text-sm">{user.displayName || 'Foydalanuvchi'}</div>
                        <div className="text-xs text-slate-400 font-medium truncate">{user.email}</div>
                      </div>
                    </div>
                    <button 
                      onClick={async () => {
                        setOpen(false);
                        await logout();
                      }} 
                      className="w-full py-2.5 bg-rose-50 text-rose-600 text-sm font-bold rounded-xl active:scale-95 transition-all text-center"
                    >
                      Tizimdan chiqish
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/login" 
                    onClick={() => setOpen(false)} 
                    className="block w-full py-3 bg-slate-900 text-white font-bold text-center rounded-xl transition-all shadow-md active:scale-95"
                  >
                    Tizimga kirish
                  </Link>
                )}
              </div>

            </div>
          </div>
        )}
      </header>

      {/* Kontent Header orqasida qolib ketmasligi uchun bo'sh joy to'ldiruvchi padding separator */}
      <div className="h-[73px]" />
    </>
  )
}

export default Header