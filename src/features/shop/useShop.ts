import { useState, useCallback, useMemo } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { get, post } from '../../shared/api/client'
import { ENDPOINTS } from '../../shared/api/endpoints'
import { queryKeys } from '../../shared/api/queryKeys'
import type { Product, CartItem, Order, ProductCategory } from '../../shared/types'

// ─── Static product catalogue (mock until backend ready) ─────────────────────
const MOCK_PRODUCTS: Product[] = [
  { id:'p1', name:'Yellow Sapphire', subtitle:'Pukhraj · for Jupiter', description:'Natural yellow sapphire, lab certified, heat untreated.', price:8499, category:'gemstone', planet:'Jupiter', rating:4.8, reviewCount:1240, inStock:true, isBestseller:false, isCertified:true,  badge:'Certified', imageStyle:'radial-gradient(circle at 38% 32%, #f4d06a, #b6913f)' },
  { id:'p2', name:'Pearl · Moti',    subtitle:'for the Moon',          description:'Fresh-water pearl, energised for Moon.', price:3299, category:'gemstone', planet:'Moon',    rating:4.7, reviewCount:880,  inStock:true, isBestseller:false, isCertified:false, imageStyle:'radial-gradient(circle at 38% 32%, #fbfbf8, #9aa39a)' },
  { id:'p3', name:'5 Mukhi Rudraksha', subtitle:'Nepali · energised',  description:'Authentic 5 mukhi rudraksha from Nepal, abhimantrit.', price:899, category:'rudraksha', rating:5.0, reviewCount:3410, inStock:true, isBestseller:true, isCertified:false, badge:'Bestseller', imageStyle:'repeating-radial-gradient(circle, #8a5a2a 0 3px, #6e4420 3px 6px)' },
  { id:'p4', name:'Amethyst · Jamunia', subtitle:'for Saturn',        description:'Natural amethyst for Saturn energy.', price:2150, category:'gemstone', planet:'Saturn', rating:4.6, reviewCount:540,  inStock:true, isBestseller:false, isCertified:false, imageStyle:'radial-gradient(circle at 38% 32%, #efe0ee, #7c5478)' },
  { id:'p5', name:'Red Coral · Moonga', subtitle:'for Mars',          description:'Italian red coral, lab tested.', price:4750, category:'gemstone', planet:'Mars', rating:4.8, reviewCount:1090, inStock:true, isBestseller:false, isCertified:false, imageStyle:'radial-gradient(circle at 38% 32%, #f6ddd6, #a64f3e)' },
  { id:'p6', name:'Shri Yantra · Brass', subtitle:'prosperity & focus', description:'Hand-engraved brass Shri Yantra, energised.', price:1299, category:'yantra', rating:4.9, reviewCount:2030, inStock:true, isBestseller:false, isCertified:false, imageStyle:'linear-gradient(135deg, #e7d6ad, #c0a86f)' },
  { id:'p7', name:'Sandalwood Mala', subtitle:'108 beads',             description:'Genuine sandalwood 108-bead japa mala.', price:699, category:'mala', rating:4.7, reviewCount:760,  inStock:true, isBestseller:false, isCertified:false, imageStyle:'linear-gradient(135deg, #cdb98f, #a08050)' },
  { id:'p8', name:'Life Report 2026', subtitle:'60-page personalised', description:'Comprehensive annual predictions based on your chart.', price:499, category:'report', rating:4.9, reviewCount:5600, inStock:true, isBestseller:false, isCertified:false, badge:'PDF', imageStyle:'radial-gradient(circle, #1a0842, #080618)' },
]

// ─── Products list ────────────────────────────────────────────────────────────
export function useProducts(category?: ProductCategory) {
  return useQuery({
    queryKey: queryKeys.products(category),
    queryFn: async () => {
      try {
        return await get<Product[]>(ENDPOINTS.commerce.products, { category } as Record<string, unknown>)
      } catch {
        return category ? MOCK_PRODUCTS.filter(p => p.category === category) : MOCK_PRODUCTS
      }
    },
    staleTime: 1000 * 60 * 10,
  })
}

// ─── Cart (client-side state — no API needed until checkout) ─────────────────
export function useCart() {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = useCallback((product: Product, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id)
      if (existing) {
        return prev.map(i => i.product.id === product.id
          ? { ...i, quantity: i.quantity + qty } : i)
      }
      return [...prev, { product, quantity: qty }]
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems(prev => prev.filter(i => i.product.id !== productId))
  }, [])

  const updateQty = useCallback((productId: string, qty: number) => {
    if (qty < 1) { removeItem(productId); return }
    setItems(prev => prev.map(i => i.product.id === productId ? { ...i, quantity: qty } : i))
  }, [removeItem])

  const clearCart = useCallback(() => setItems([]), [])

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const count    = items.reduce((sum, i) => sum + i.quantity, 0)

  const cartValue = useMemo(() => ({
    items,
    count,
    subtotal,
    addItem,
    removeItem,
    updateQty,
    clearCart
  }), [items, count, subtotal, addItem, removeItem, updateQty, clearCart])

  return cartValue
}

// ─── Create order (checkout) ──────────────────────────────────────────────────
export function useCreateOrder() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (params: { items: CartItem[]; discountCode?: string }) =>
      post<Order>(ENDPOINTS.commerce.createOrder, params),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.orders() }),
  })
}

// ─── Order history ────────────────────────────────────────────────────────────
export function useOrders() {
  return useQuery({
    queryKey: queryKeys.orders(),
    queryFn: () => get<Order[]>(ENDPOINTS.commerce.orders),
    staleTime: 1000 * 60,
  })
}
