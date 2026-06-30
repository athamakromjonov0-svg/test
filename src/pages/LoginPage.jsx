import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
  const { loginWithGoogle, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      navigate('/')
    }
  }, [user, navigate])

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle()
    } catch (error) {
      console.error('Google bilan kirishda xatolik:', error.message)
    }
  }

  return (
    <div className="fixed inset-0 h-full w-full flex bg-[#03060f] text-slate-100 overflow-hidden antialiased selection:bg-indigo-500">
      
      {/* ================= LEFT SIDE: VISUAL ART & BRANDING (50%) ================= */}
      <div className="hidden lg:flex lg:w-[50%] h-full relative items-center justify-center p-16 border-r border-white/[0.04] overflow-hidden bg-[#050918]">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-indigo-600/20 rounded-full blur-[130px] custom-pulse-fast"></div>
        <div className="absolute bottom-[-10%] right-[10%] w-[35vw] h-[35vw] bg-pink-500/10 rounded-full blur-[150px] custom-pulse-slow"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:30px_30px]"></div>

        <div className="relative z-10 max-w-xl space-y-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
            <span className="text-xs font-semibold tracking-wide text-slate-300 uppercase">A Shop Ecosystem</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-6xl font-black tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-indigo-300">
              A Shop Premium
            </h1>
            <p className="text-lg text-slate-400 font-medium leading-relaxed max-w-md">
              Eksklyuziv mahsulotlar, xavfsiz to'lovlar va dunyo darajasidagi interfeys tizimi.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/[0.06]">
            <div>
              <div className="text-3xl font-bold text-white font-mono">99.9%</div>
              <div className="text-xs text-slate-500 font-medium mt-1">Uptime Protection</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white font-mono">256-bit</div>
              <div className="text-xs text-slate-500 font-medium mt-1">AES Encryption</div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= RIGHT SIDE: ULTRA-PREMIUM INTERFACE (50%) ================= */}
      <div className="w-full lg:w-[50%] h-full flex flex-col justify-center px-6 sm:px-20 md:px-28 relative bg-[#040814]">
        
        {/* Background Mesh Gradients only for Right Side */}
        <div className="absolute top-[-20%] right-[-10%] w-[40vw] h-[40vw] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[30vw] h-[30vw] bg-pink-500/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="w-full max-w-md mx-auto space-y-8 relative z-10">
          
          {/* Brand Identity */}
          <div className="space-y-4">
            <div className="w-14 h-14 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(99,102,241,0.35)] transform hover:scale-105 transition-transform duration-300">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
            </div>
            <div className="space-y-1">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Xush kelibsiz
              </h2>
              <p className="text-sm text-slate-400 font-medium">
                Platformaga xavfsiz ulanishni faollashtiring.
              </p>
            </div>
          </div>

          {/* ================= VISUAL LOGIN FORM BUILDER (PRO LOOK) ================= */}
          <div className="space-y-4 p-1 bg-white/[0.01] border border-white/[0.05] rounded-3xl backdrop-blur-sm">
            
            {/* Fake Email Input (Vizual boyitish uchun) */}
            <div className="px-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-2xl opacity-40 pointer-events-none flex items-center justify-between">
              <span className="text-sm text-slate-400 font-medium">example@shop.com</span>
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206"/></svg>
            </div>

            {/* Divider text lines */}
            <div className="flex items-center gap-3 my-2 px-2">
              <div className="h-[1px] flex-1 bg-white/[0.06]"></div>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Fast Pass Option</span>
              <div className="h-[1px] flex-1 bg-white/[0.06]"></div>
            </div>

            {/* ACTUALLY WORKING PRO GOOGLE BUTTON */}
            <button 
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-4 px-6 py-4.5 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-2xl transition-all duration-300 active:scale-[0.98] shadow-[0_4px_25px_rgba(255,255,255,0.08)] hover:shadow-[0_12px_35px_rgba(255,255,255,0.25)] group relative overflow-hidden"
            >
              {/* Internal hover shine effect */}
              <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-slate-900/5 to-transparent -skew-x-12 -translate-x-full group-hover:animate-[shimmerBtn_1.4s_infinite]"></div>
              
              <img 
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google" 
                className="w-5 h-11 object-contain group-hover:scale-110 transition-transform duration-300" 
              />
              <span className="tracking-wide">Google bilan darhol kirish</span>
            </button>
          </div>

          {/* Footer Notice */}
          <div className="pt-6 border-t border-white/[0.04] flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              Avtorizatsiya Google Firebase OAuth orqali amalga oshiriladi. Tizim sizning parollaringiz yoki shaxsiy xabarlaringizni saqlamaydi.
            </p>
          </div>
        </div>
      </div>

      {/* ================= CUSTOM SMOOTH ANIMATIONS ================= */}
      <style>{`
        html, body {
          overflow: hidden !important;
          margin: 0;
          padding: 0;
          width: 100%;
          height: 100%;
          background-color: #03060f;
        }

        @keyframes shimmerBtn {
          100% { transform: skewX(-12deg) translateX(250%); }
        }

        .custom-pulse-fast {
          animation: pulseFast 12s infinite ease-in-out alternate;
        }
        .custom-pulse-slow {
          animation: pulseSlow 16s infinite ease-in-out alternate;
        }

        @keyframes pulseFast {
          0% { transform: scale(1) translate(0px, 0px); opacity: 0.6; }
          100% { transform: scale(1.1) translate(25px, -15px); opacity: 0.8; }
        }

        @keyframes pulseSlow {
          0% { transform: scale(1) translate(0px, 0px); opacity: 0.4; }
          100% { transform: scale(1.05) translate(-20px, 25px); opacity: 0.7; }
        }
      `}</style>
    </div>
  )
}

export default LoginPage