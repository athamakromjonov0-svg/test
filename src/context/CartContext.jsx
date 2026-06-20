/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem('a_shop_cart')
      return raw ? JSON.parse(raw) : []
    } catch {
      // ignore parse errors
      return []
    }
  })
  const [lastAction, setLastAction] = useState(null)

  useEffect(() => {
    try { localStorage.setItem('a_shop_cart', JSON.stringify(cart)) } catch { /* ignore */ }
  }, [cart])

  const addToCart = (product) => {
    setCart((c) => {
      const found = c.find((i) => i.id === product.id)
      let next
      if (found) next = c.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      else next = [...c, { ...product, qty: 1 }]
      try { console.log('addToCart', product.id, next.find((i) => i.id === product.id)?.qty) } catch { /* ignore */ }
      setLastAction(`${product.title} +1`)
      return next
    })
    // clear flash after short delay
    setTimeout(() => setLastAction(null), 1200)
  }

  const decreaseQty = (id) => {
    setCart((c) => {
      const found = c.find((i) => i.id === id)
      if (!found) return c
      let next
      if (found.qty <= 1) next = c.filter((i) => i.id !== id)
      else next = c.map((i) => i.id === id ? { ...i, qty: i.qty - 1 } : i)
      try { console.log('decreaseQty', id, next.find((i) => i.id === id)?.qty) } catch { /* ignore */ }
      setLastAction(found ? `${found.title} −1` : null)
      setTimeout(() => setLastAction(null), 1200)
      return next
    })
  }

  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id))
  const clearCart = () => setCart([])

  const total = cart.reduce((s, i) => s + (i.price * i.qty), 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, decreaseQty, removeFromCart, clearCart, total, lastAction }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)

export default CartContext
