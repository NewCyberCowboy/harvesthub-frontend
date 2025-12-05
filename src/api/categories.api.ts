import api from './axios'
import {
    CategoryDto,
    CreateCategoryDto,
    UpdateCategoryDto,
    ApiResponse
} from '@/types/backend'

export const categoriesApi = {
    // Получение всех категорий
    getCategories: async (): Promise<CategoryDto[]> => {
        const response = await api.get<ApiResponse<CategoryDto[]>>('/Categories')
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to fetch categories')
        }
        return response.data.data
    },

    // Получение категории по ID
    getCategoryById: async (id: number): Promise<CategoryDto> => {
        const response = await api.get<ApiResponse<CategoryDto>>(`/Categories/${id}`)
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to fetch category')
        }
        return response.data.data
    },

    // Получение дерева категорий
    getCategoryTree: async (): Promise<CategoryDto[]> => {
        const response = await api.get<ApiResponse<CategoryDto[]>>('/Categories/tree')
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to fetch category tree')
        }
        return response.data.data
    },

    // Создание категории (для админа)
    createCategory: async (categoryData: CreateCategoryDto): Promise<CategoryDto> => {
        const response = await api.post<ApiResponse<CategoryDto>>('/Categories', categoryData)
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to create category')
        }
        return response.data.data
    },

    // Обновление категории (для админа)
    updateCategory: async (id: number, categoryData: UpdateCategoryDto): Promise<CategoryDto> => {
        const response = await api.put<ApiResponse<CategoryDto>>(`/Categories/${id}`, categoryData)
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to update category')
        }
        return response.data.data
    },

    // Удаление категории (для админа)
    deleteCategory: async (id: number): Promise<boolean> => {
        const response = await api.delete<ApiResponse<boolean>>(`/Categories/${id}`)
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to delete category')
        }
        return response.data.data
    }
}