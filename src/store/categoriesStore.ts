// src/store/categoriesStore.ts
import { create } from 'zustand'
import { CategoryDto } from '@/types/backend'

interface CategoriesStore {
    categories: CategoryDto[]
    isLoading: boolean
    error: string | null

    fetchCategories: () => Promise<void>
    setLoading: (loading: boolean) => void
    setError: (error: string | null) => void
    clearError: () => void
}

export const useCategoriesStore = create<CategoriesStore>((set) => ({
    categories: [],
    isLoading: false,
    error: null,

    fetchCategories: async () => {
        set({ isLoading: true, error: null })
        try {
            // TODO: Реализовать реальный запрос
            // Временно заглушка
            const mockCategories: CategoryDto[] = [
                {
                    categoryId: 1,
                    name: 'Овощи',
                    description: 'Свежие овощи',
                    children: []
                },
                {
                    categoryId: 2,
                    name: 'Фрукты',
                    description: 'Сезонные фрукты',
                    children: []
                },
                {
                    categoryId: 3,
                    name: 'Молочные продукты',
                    description: 'Молоко, сыр, йогурты',
                    children: []
                }
            ]
            set({ categories: mockCategories, isLoading: false })
        } catch (error) {
            set({
                error: error instanceof Error ? error.message : 'Ошибка загрузки категорий',
                isLoading: false
            })
        }
    },

    setLoading: (loading) => set({ isLoading: loading }),
    setError: (error) => set({ error }),
    clearError: () => set({ error: null })
}))