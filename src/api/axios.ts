import axios from 'axios'
import { useAuthStore } from '@/store/auth.store'

// Базовый URL вашего C# бэкенда
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5272/api'

// Функция для получения токена
const getToken = () => {
    // 1. Пробуем получить из localStorage напрямую
    const token = localStorage.getItem('token') ||
        localStorage.getItem('auth_token') ||
        sessionStorage.getItem('token')

    // 2. Если не нашли в localStorage, пробуем получить из store
    if (!token) {
        try {
            const storeToken = useAuthStore.getState().token
            if (storeToken) {
                console.log('Токен найден в store')
                return storeToken
            }
        } catch (error) {
            console.warn('Ошибка при получении токена из store:', error)
        }
    }

    console.log('Токен из хранилища:', token ? 'есть' : 'нет')
    return token
}

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request interceptor для добавления JWT токена
api.interceptors.request.use(
    (config) => {
        const token = getToken()
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
            console.log('Добавлен токен в заголовок для:', config.url)
        } else {
            console.warn('Токен не найден для запроса:', config.url)
        }
        return config
    },
    (error) => {
        console.error('Ошибка в request interceptor:', error)
        return Promise.reject(error)
    }
)

// Response interceptor для обработки ошибок
api.interceptors.response.use(
    (response) => {
        return response
    },
    async (error) => {
        const originalRequest = error.config

        // Если ошибка 401 (Unauthorized)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            // Очищаем токен
            useAuthStore.getState().logout()

            // НЕ перенаправляем если мы на тестовой странице
            if (window.location.pathname !== '/login' &&
                window.location.pathname !== '/test') { // ← Добавили проверку
                window.location.href = '/login?session_expired=true'
            }
        }

        // Обработка других ошибок
        const errorMessage = error.response?.data?.message ||
            error.response?.data?.title ||
            error.message ||
            'Произошла ошибка'

        return Promise.reject(new Error(errorMessage))
    }
)

export default api