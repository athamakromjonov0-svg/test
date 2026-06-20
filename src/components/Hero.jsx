import { useEffect, useState, useRef } from 'react'

const slides = [
  { id: 1, title: 'Yangi MacBooklar', subtitle: "Eng so'nggi M2 va Pro modellari", img: 'https://via.placeholder.com/1400x500?text=MacBook+Sale' },
  { id: 2, title: 'Noutbuklar', subtitle: "Ish va o'yin uchun kuchli variantlar", img: 'https://via.placeholder.com/1400x500?text=Notebooks' },
  { id: 3, title: 'PC Buildlar', subtitle: "O'zingizga mos yig'ilgan tizimlar", img: 'https://via.placeholder.com/1400x500?text=PC+Builds' },
]

const Hero = () => {
  const [idx, setIdx] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    // start autoplay
    intervalRef.current = setInterval(() => setIdx((i) => (i + 1) % slides.length), 4000)
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [])

  function startAuto() {
    stopAuto()
    intervalRef.current = setInterval(() => setIdx((i) => (i + 1) % slides.length), 4000)
  }

  function stopAuto() { if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null } }

  const prev = () => setIdx((i) => (i - 1 + slides.length) % slides.length)
  const next = () => setIdx((i) => (i + 1) % slides.length)

  return (
    <div className="pro-card hero-card overflow-hidden relative" onMouseEnter={stopAuto} onMouseLeave={startAuto}>
      <div className="hero-slides" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {slides.map((s) => (
          <div key={s.id} className="hero-slide">
            <img src={s.img} alt={s.title} className="w-full h-64 sm:h-80 md:h-96 object-cover" />
            <div className="hero-overlay">
              <h2 className="text-2xl md:text-4xl font-extrabold">{s.title}</h2>
              <p className="mt-2 text-sm md:text-lg">{s.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <button aria-label="Prev slide" className="hero-arrow left" onClick={prev}>&larr;</button>
      <button aria-label="Next slide" className="hero-arrow right" onClick={next}>&rarr;</button>

      <div className="hero-indicators">
        {slides.map((s, i) => (
          <button key={s.id} onClick={() => setIdx(i)} className={`hero-dot ${i === idx ? 'active' : ''}`} aria-label={`Go to slide ${i+1}`}></button>
        ))}
      </div>
    </div>
  )
}

export default Hero
