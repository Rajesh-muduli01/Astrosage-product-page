import { createContext, useContext, type ReactNode } from 'react'
import { useCart } from './useShop'
import type { CartItem, Product } from '../../shared/types'

interface CartContextValue {
  items:      CartItem[]
  count:      number
  subtotal:   number
  addItem:    (product: Product, qty?: number) => void
  removeItem: (productId: string) => void
  updateQty:  (productId: string, qty: number) => void
  clearCart:  () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useCart()
  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>
}

export function useCartContext(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCartContext must be inside <CartProvider>')
  return ctx
}
