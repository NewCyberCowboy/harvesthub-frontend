import api from './axios'
import {
    OrderDto,
    CreateOrderDto,
    UpdateOrderStatusDto,
    ApiResponse
} from '@/types/backend'

export const ordersApi = {
    // Получение заказов пользователя
    getUserOrders: async (): Promise<OrderDto[]> => {
        const response = await api.get<ApiResponse<OrderDto[]>>('/Orders/my-orders')
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to fetch orders')
        }
        return response.data.data
    },

    // Получение заказа по ID
    getOrderById: async (id: number): Promise<OrderDto> => {
        const response = await api.get<ApiResponse<OrderDto>>(`/Orders/${id}`)
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to fetch order')
        }
        return response.data.data
    },

    // Создание заказа
    createOrder: async (orderData: CreateOrderDto): Promise<OrderDto> => {
        const response = await api.post<ApiResponse<OrderDto>>('/Orders', orderData)
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to create order')
        }
        return response.data.data
    },

    // Обновление статуса заказа (для фермера/админа)
    updateOrderStatus: async (id: number, statusData: UpdateOrderStatusDto): Promise<OrderDto> => {
        const response = await api.put<ApiResponse<OrderDto>>(`/Orders/${id}/status`, statusData)
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to update order status')
        }
        return response.data.data
    },

    // Удаление заказа (для админа)
    deleteOrder: async (id: number): Promise<boolean> => {
        const response = await api.delete<ApiResponse<boolean>>(`/Orders/${id}`)
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to delete order')
        }
        return response.data.data
    },

    // Получение заказов фермера (если пользователь - фермер)
    getFarmerOrders: async (): Promise<OrderDto[]> => {
        const response = await api.get<ApiResponse<OrderDto[]>>('/Orders/farmer/orders')
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to fetch farmer orders')
        }
        return response.data.data
    }
}