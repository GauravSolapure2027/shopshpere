import { createContext, useContext, useEffect, useMemo, useState } from 'react'
const ShopContext = createContext(null)
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => read('shopsphere_cart', []))
  const [customer, setCustomer] = useState(() => read('shopsphere_customer', null))
  useEffect(() => localStorage.setItem('shopsphere_cart', JSON.stringify(cart)), [cart])
  useEffect(() => customer ? localStorage.setItem('shopsphere_customer', JSON.stringify(customer)) : localStorage.removeItem('shopsphere_customer'), [customer])
  const addToCart = (product, quantity = 1) => setCart(old => {
    const found = old.find(x => x.id === product.id)
    if (found) return old.map(x => x.id === product.id ? { ...x, quantity: Math.min((x.quantity || 1) + quantity, product.stock || 99) } : x)
    return [...old, { ...product, quantity }]
  })
  const updateQuantity = (id, quantity) => setCart(old => old.map(x => x.id === id ? { ...x, quantity: Math.max(1, Math.min(Number(quantity), x.stock || 99)) } : x))
  const removeFromCart = id => setCart(old => old.filter(x => x.id !== id))
  const clearCart = () => setCart([])
  const value = useMemo(() => ({
    cart, customer, setCustomer, addToCart, updateQuantity, removeFromCart, clearCart,
    cartCount: cart.reduce((n, x) => n + x.quantity, 0),
    subtotal: cart.reduce((n, x) => n + Number(x.price || 0) * x.quantity, 0),
  }), [cart, customer])
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
export const useShop = () => useContext(ShopContext)
