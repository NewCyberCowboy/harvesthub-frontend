// src/components/admin/ProductForm.tsx
import { useState } from 'react'
import { X } from 'lucide-react'
import { useCategoriesStore } from '@/store/categoriesStore'
import { ProductDto, CreateProductDto, UpdateProductDto, ProductStatus } from '@/types/backend'

interface ProductFormProps {
    product?: ProductDto
    onSubmit: (data: CreateProductDto | UpdateProductDto) => Promise<void>
    onClose: () => void
}

export default function ProductForm({ product, onSubmit, onClose }: ProductFormProps) {
    const { categories } = useCategoriesStore()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const [formData, setFormData] = useState({
        name: product?.name || '',
        description: product?.description || '',
        basePrice: product?.basePrice || 0,
        currentStock: product?.currentStock || 0,
        categoryId: product?.categoryId || (categories[0]?.categoryId || 0),
        status: product?.status || ProductStatus.Available,
        harvestDate: product?.harvestDate?.split('T')[0] || '',
        expiryDate: product?.expiryDate?.split('T')[0] || '',
        storageConditions: product?.storageConditions || ''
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
            if (formData.basePrice <= 0) {
                throw new Error('Цена должна быть больше 0')
            }
            if (formData.categoryId <= 0) {
                throw new Error('Выберите категорию')
            }

            const submitData: CreateProductDto | UpdateProductDto = {
                name: formData.name.trim(),
                description: formData.description.trim() || undefined,
                basePrice: parseFloat(formData.basePrice.toString()),
                currentStock: parseInt(formData.currentStock.toString()),
                categoryId: parseInt(formData.categoryId.toString()),
               /* status: formData.status as ProductStatus, // Используем тип*/
                harvestDate: formData.harvestDate || undefined,
                expiryDate: formData.expiryDate || undefined,
                storageConditions: formData.storageConditions.trim() || undefined
            }

   

            await onSubmit(submitData)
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
            [name]: value
        }))
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Заголовок */}
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-xl font-semibold">
                        {product ? 'Редактировать продукт' : 'Добавить новый продукт'}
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
                                Название продукта *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                placeholder="Например: Свежие помидоры"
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
                                placeholder="Описание продукта..."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Цена */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Цена (₽) *
                                </label>
                                <input
                                    type="number"
                                    name="basePrice"
                                    value={formData.basePrice}
                                    onChange={handleChange}
                                    min="0"
                                    step="0.01"
                                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    required
                                />
                            </div>

                            {/* Количество */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Количество в наличии *
                                </label>
                                <input
                                    type="number"
                                    name="currentStock"
                                    value={formData.currentStock}
                                    onChange={handleChange}
                                    min="0"
                                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    required
                                />
                            </div>

                            {/* Категория */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Категория *
                                </label>
                                <select
                                    name="categoryId"
                                    value={formData.categoryId}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    required
                                >
                                    <option value="">Выберите категорию</option>
                                    {categories.map(category => (
                                        <option key={category.categoryId} value={category.categoryId}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Статус */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Статус *
                                </label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    required
                                >
                                    <option value={ProductStatus.Available}>В наличии</option>
                                    <option value={ProductStatus.OutOfStock}>Нет в наличии</option>
                                    <option value={ProductStatus.ComingSoon}>Скоро в продаже</option>
                                    <option value={ProductStatus.Discontinued}>Снят с продажи</option>
                                </select>
                            </div>

                            {/* Дата сбора */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Дата сбора урожая
                                </label>
                                <input
                                    type="date"
                                    name="harvestDate"
                                    value={formData.harvestDate}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>

                            {/* Срок годности */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Срок годности до
                                </label>
                                <input
                                    type="date"
                                    name="expiryDate"
                                    value={formData.expiryDate}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Условия хранения */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Условия хранения
                            </label>
                            <input
                                type="text"
                                name="storageConditions"
                                value={formData.storageConditions}
                                onChange={handleChange}
                                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                placeholder="Например: Хранить при температуре +2...+4°C"
                            />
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
                            {isLoading ? 'Сохранение...' : product ? 'Сохранить' : 'Добавить продукт'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}