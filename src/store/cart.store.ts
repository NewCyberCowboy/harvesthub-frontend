import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product } from '@/types/product'
import { ordersApi } from '@/api/orders.api'
import { OrderDto } from '@/types/backend' // ДОБАВЬТЕ ЭТОТ ИМПОРТ

export interface CartItem {
    productId: string
    product: Product
    quantity: number
}

interface CartStore {
    items: CartItem[]
    totalItems: number
    totalPrice: number
    deliveryCost: number
    freeDeliveryThreshold: number
    isCartOpen: boolean

    // Действия
    addItem: (product: Product, quantity?: number) => void
    removeItem: (productId: string) => void
    updateQuantity: (productId: string, quantity: number) => void
    clearCart: () => void
    toggleCart: () => void
    getItem: (productId: string) => CartItem | undefined
    calculateTotals: () => void
    getDeliveryPrice: () => number
    getTotalWithDelivery: () => number

    // ИСПРАВЛЯЕМ тип:
    createOrderFromCart: (deliveryAddress: string, customerNotes?: string) => Promise<OrderDto> // вместо any
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            totalItems: 0,
            totalPrice: 0,
            deliveryCost: 200,
            freeDeliveryThreshold: 2000,
            isCartOpen: false,

            // === ДОБАВЬТЕ ЭТИ МЕТОДЫ ===
            addItem: (product, quantity = 1) => {
                set((state) => {
                    const existingItem = state.items.find(item => item.productId === product.id)

                    if (existingItem) {
                        const updatedItems = state.items.map(item =>
                            item.productId === product.id
                                ? { ...item, quantity: item.quantity + quantity }
                                : item
                        )
                        const newState = { items: updatedItems }
                        get().calculateTotals()
                        return newState
                    } else {
                        const newItem: CartItem = {
                            productId: product.id,
                            product,
                            quantity
                        }
                        const newState = { items: [...state.items, newItem] }
                        get().calculateTotals()
                        return newState
                    }
                })
            },

            removeItem: (productId) => {
                set((state) => {
                    const newState = {
                        items: state.items.filter(item => item.productId !== productId)
                    }
                    get().calculateTotals()
                    return newState
                })
            },

            updateQuantity: (productId, quantity) => {
                if (quantity < 1) {
                    get().removeItem(productId)
                    return
                }

                set((state) => {
                    const updatedItems = state.items.map(item =>
                        item.productId === productId
                            ? { ...item, quantity }
                            : item
                    )
                    const newState = { items: updatedItems }
                    get().calculateTotals()
                    return newState
                })
            },

            clearCart: () => {
                set({ items: [], totalItems: 0, totalPrice: 0 })
            },

            toggleCart: () => {
                set((state) => ({ isCartOpen: !state.isCartOpen }))
            },

            getItem: (productId) => {
                return get().items.find(item => item.productId === productId)
            },

            calculateTotals: () => {
                const state = get()
                const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)
                const totalPrice = state.items.reduce((sum, item) => {
                    const price = item.product.discountPrice || item.product.price
                    return sum + (price * item.quantity)
                }, 0)

                set({ totalItems, totalPrice })
            },

            getDeliveryPrice: () => {
                const { totalPrice, deliveryCost, freeDeliveryThreshold } = get()
                return totalPrice >= freeDeliveryThreshold ? 0 : deliveryCost
            },

            getTotalWithDelivery: () => {
                const { totalPrice } = get()
                return totalPrice + get().getDeliveryPrice()
            },
            // === КОНЕЦ ДОБАВЛЕННЫХ МЕТОДОВ ===

            createOrderFromCart: async (deliveryAddress: string, customerNotes?: string) => {
                const state = get()
                const cartItems = state.items

                if (cartItems.length === 0) {
                    throw new Error('Корзина пуста')
                }

                try {
                    const orderItems = cartItems.map(item => ({
                        productId: parseInt(item.productId),
                        quantity: item.quantity,
                        price: item.product.discountPrice || item.product.price 
                    }))


                    const orderData = {
                        deliveryAddress,
                        customerNotes,
                        items: orderItems
                    }

                    const newOrder = await ordersApi.createOrder(orderData)

                    state.clearCart()

                    return newOrder

                } catch (error) {
                    console.error('Ошибка при создании заказа:', error)
                    throw error
                }
            }
        }),
        {
            name: 'cart-storage',
        }
    )
)