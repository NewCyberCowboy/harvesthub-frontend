// src/components/admin/CategoryForm.tsx
import { useState } from 'react'
import { X } from 'lucide-react'
import { CategoryDto, CreateCategoryDto, UpdateCategoryDto } from '@/types/backend'

interface CategoryFormProps {
    category?: CategoryDto
    categories: CategoryDto[]
    onSubmit: (data: CreateCategoryDto | UpdateCategoryDto) => Promise<void>
    onClose: () => void
}

export default function CategoryForm({ category, categories, onSubmit, onClose }: CategoryFormProps) {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const [formData, setFormData] = useState({
        name: category?.name || '',
        description: category?.description || '',
        parentId: category?.parentId || undefined
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            // Валидация
            if (!formData.name.trim()) {
                throw new Error('Название обязательно')
            }

            const submitData: CreateCategoryDto | UpdateCategoryDto = {
                name: formData.name.trim(),
                description: formData.description.trim() || undefined,
                parentId: formData.parentId
            }

            // Для обновления создаем объект только с измененными полями
            if (category) {
                const updateData: UpdateCategoryDto = {}

                if (submitData.name !== category.name) updateData.name = submitData.name
                if (submitData.description !== category.description) updateData.description = submitData.description
                if (submitData.parentId !== category.parentId) updateData.parentId = submitData.parentId

                // Если ничего не изменилось, просто закрываем форму
                if (Object.keys(updateData).length === 0) {
                    onClose()
                    return
                }

                await onSubmit(updateData)
            } else {
                await onSubmit(submitData as CreateCategoryDto)
            }

            onClose()
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Произошла ошибка')
        } finally {
            setIsLoading(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value === '' ? undefined : value
        }))
    }

    // Функция для получения плоского списка категорий (без текущей для избежания циклов)
    const getAvailableCategories = () => {
        return categories.filter(cat =>
            !category || cat.categoryId !== category.categoryId
        )
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                {/* Заголовок */}
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-xl font-semibold">
                        {category ? 'Редактировать категорию' : 'Добавить новую категорию'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-gray-100 rounded"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Форма */}
                <form onSubmit={handleSubmit} className="p-6">
                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Название */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Название категории *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                placeholder="Например: Овощи"
                                required
                            />
                        </div>

                        {/* Описание */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Описание
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={3}
                                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                placeholder="Описание категории..."
                            />
                        </div>

                        {/* Родительская категория */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Родительская категория
                            </label>
                            <select
                                name="parentId"
                                value={formData.parentId || ''}
                                onChange={handleChange}
                                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                                <option value="">Без родительской категории (корневая)</option>
                                {getAvailableCategories().map(cat => (
                                    <option key={cat.categoryId} value={cat.categoryId}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Кнопки */}
                    <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                            disabled={isLoading}
                        >
                            Отмена
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Сохранение...' : category ? 'Сохранить' : 'Добавить категорию'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}