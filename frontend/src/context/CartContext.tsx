import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type CartItem = {
	id: number
	title: string
	price: number
	imageUrl: string
	qty: number
}

type CartContextValue = {
	items: CartItem[]
	addItem: (item: Omit<CartItem, 'qty'>, qty?: number) => void
	removeItem: (id: number) => void
	clear: () => void
	totalQty: number
	totalPrice: number
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

const STORAGE_KEY = 'akfinity_cart_v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
	const [items, setItems] = useState<CartItem[]>(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY)
			return raw ? (JSON.parse(raw) as CartItem[]) : []
		} catch {
			return []
		}
	})

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
	}, [items])

	function addItem(item: Omit<CartItem, 'qty'>, qty = 1) {
		setItems(prev => {
			const existing = prev.find(i => i.id === item.id)
			if (existing) {
				return prev.map(i => (i.id === item.id ? { ...i, qty: i.qty + qty } : i))
			}
			return [...prev, { ...item, qty }]
		})
	}

	function removeItem(id: number) {
		setItems(prev => prev.filter(i => i.id !== id))
	}

	function clear() {
		setItems([])
	}

	const { totalQty, totalPrice } = useMemo(() => {
		return {
			totalQty: items.reduce((s, i) => s + i.qty, 0),
			totalPrice: items.reduce((s, i) => s + i.qty * i.price, 0),
		}
	}, [items])

	const value: CartContextValue = { items, addItem, removeItem, clear, totalQty, totalPrice }
	return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
	const ctx = useContext(CartContext)
	if (!ctx) throw new Error('useCart must be used within CartProvider')
	return ctx
}

