// src/pages/products/ProductDetailPage.tsx - ЗАВЕРШЕННАЯ ВЕРСИЯ
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCartStore } from '@/store/cart.store'
import { productsApi } from '@/api/products.api'
import { mapDtoToProduct } from '@/types/product'
import { ProductDto } from '@/types/backend'
import { Package, User, Tag, Calendar, Shield } from 'lucide-react'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

export default function ProductDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { addItem } = useCartStore()

    const [productDto, setProductDto] = useState<ProductDto | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [quantity, setQuantity] = useState(1)

    useEffect(() => {
        const loadProduct = async () => {
            if (!id) return

            setIsLoading(true)
            setError(null)

            try {
                const productId = parseInt(id, 10)
                console.log('Загружаем продукт ID:', productId)

                const productData = await productsApi.getProductById(productId)
                console.log('Продукт загружен:', productData)

                setProductDto(productData)
            } catch (err) {
                console.error('Ошибка загрузки:', err)
                setError(err instanceof Error ? err.message : 'Неизвестная ошибка')
            } finally {
                setIsLoading(false)
            }
        }

        loadProduct()
    }, [id])

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Загрузка товара...</p>
                </div>
            </div>
        )
    }

    if (error || !productDto) {
        return (
            <div className="container mx-auto px-4 py-8">
                <button
                    onClick={() => navigate('/products')}
                    className="mb-4 px-4 py-2 border rounded-lg hover:bg-gray-50 flex items-center gap-2"
                >
                    ← Назад к каталогу
                </button>
                <div className="text-center py-12">
                    <div className="text-4xl mb-2">😕</div>
                    <h1 className="text-xl font-bold mb-2">Товар не найден</h1>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                        {error || `Продукт с ID ${id} не существует или был удален`}
                    </p>
                    <button
                        onClick={() => navigate('/products')}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                        Перейти в каталог
                    </button>
                </div>
            </div>
        )
    }

    // Конвертируем DTO в Product
    const product = mapDtoToProduct(productDto)

    const handleAddToCart = () => {
        if (product.stock > 0) {
            addItem(product, quantity)
        }
    }

    const formatDate = (dateString: string | undefined) => {
        if (!dateString) return 'Не указана'
        try {
            return format(new Date(dateString), 'dd.MM.yyyy', { locale: ru })
        } catch {
            return 'Неверный формат даты'
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Available': return 'bg-green-100 text-green-800'
            case 'OutOfStock': return 'bg-red-100 text-red-800'
            case 'ComingSoon': return 'bg-blue-100 text-blue-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Хлебные крошки */}
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
                <button
                    onClick={() => navigate('/products')}
                    className="hover:text-green-600"
                >
                    Каталог
                </button>
                <span>/</span>
                <span className="font-medium">{product.name}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Левая колонка - изображение */}
                <div>
                    <div className="w-full aspect-square bg-gray-50 rounded-2xl flex items-center justify-center border">
                        <div className="text-center">
                            <span className="text-8xl">🍎</span>
                            <p className="mt-4 text-gray-500 text-sm">
                                Изображение продукта
                            </p>
                        </div>
                    </div>
                </div>

                {/* Правая колонка - информация */}
                <div>
                    {/* Заголовок */}
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                        {product.name}
                    </h1>

                    {/* Описание */}
                    {product.description && (
                        <p className="text-gray-600 mb-6 text-lg">
                            {product.description}
                        </p>
                    )}

                    {/* Цена и статус */}
                    <div className="mb-8">
                        <div className="flex items-baseline gap-3 mb-4">
                            <span className="text-4xl font-bold text-gray-900">
                                {product.price} ₽
                            </span>
                            <span className="text-gray-500">за шт.</span>
                        </div>

                        <div className="flex flex-wrap gap-3 mb-4">
                            <span className={`px-4 py-2 rounded-full font-medium ${getStatusColor(product.status || '')}`}>
                                {product.status === 'Available' && 'В наличии'}
                                {product.status === 'OutOfStock' && 'Нет в наличии'}
                                {product.status === 'ComingSoon' && 'Скоро в продаже'}
                                {product.status === 'Discontinued' && 'Снят с продажи'}
                            </span>

                            <span className={`px-4 py-2 rounded-full font-medium ${product.stock > 0
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                <Package className="inline h-4 w-4 mr-2" />
                                {product.stock} шт.
                            </span>
                        </div>
                    </div>

                    {/* Информация о продукте */}
                    <div className="mb-8 p-6 bg-gray-50 rounded-2xl">
                        <h3 className="text-lg font-semibold mb-4">Детали продукта</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <User className="h-5 w-5 text-gray-500" />
                                <div>
                                    <div className="font-medium">Фермер</div>
                                    <div className="text-gray-600">{product.farmerName}</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Tag className="h-5 w-5 text-gray-500" />
                                <div>
                                    <div className="font-medium">Категория</div>
                                    <div className="text-gray-600">{product.categoryName}</div>
                                </div>
                            </div>

                            {productDto.harvestDate && (
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <div className="font-medium">Дата сбора</div>
                                        <div className="text-gray-600">{formatDate(productDto.harvestDate)}</div>
                                    </div>
                                </div>
                            )}

                            {productDto.expiryDate && (
                                <div className="flex items-center gap-3">
                                    <Shield className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <div className="font-medium">Срок годности</div>
                                        <div className="text-gray-600">до {formatDate(productDto.expiryDate)}</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Управление количеством и корзина */}
                    <div className="mb-8">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                                <button
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    className="px-4 py-3 hover:bg-gray-100 transition-colors disabled:opacity-50"
                                    disabled={quantity <= 1}
                                >
                                    –
                                </button>
                                <span className="px-6 py-3 min-w-[3rem] text-center font-medium text-lg">
                                    {quantity}
                                </span>
                                <button
                                    onClick={() => setQuantity(q => q + 1)}
                                    className="px-4 py-3 hover:bg-gray-100 transition-colors disabled:opacity-50"
                                    disabled={product.stock <= 0}
                                >
                                    +
                                </button>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={product.stock <= 0}
                                className="flex-1 px-8 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg font-medium"
                            >
                                {product.stock > 0 ? 'Добавить в корзину' : 'Нет в наличии'}
                            </button>
                        </div>

                        {/* Итого */}
                        <div className="p-5 bg-green-50 rounded-xl border border-green-200">
                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="text-gray-700">Итого за {quantity} шт.</div>
                                    <div className="text-sm text-gray-500">
                                        {product.price} ₽ × {quantity} шт.
                                    </div>
                                </div>
                                <div className="text-2xl font-bold text-green-700">
                                    {(product.price * quantity).toFixed(2)} ₽
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Дополнительная информация */}
                    {productDto.storageConditions && (
                        <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                            <div className="font-medium text-blue-800 mb-2">Условия хранения</div>
                            <div className="text-blue-700">{productDto.storageConditions}</div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}