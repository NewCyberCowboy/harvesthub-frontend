// src/pages/products/ProductsPage.tsx
import { useEffect, useState } from 'react'
import { useProductsStore } from '@/store/products.store'
import { productsApi } from '@/api/products.api'
import { mapDtoToProduct } from '@/types/product'
import { ProductCard } from '@/components/products/ProductCard'
import { Search, Filter, Loader2 } from 'lucide-react'

export default  function ProductsPage() {
    const { products, setProducts, setLoading } = useProductsStore()
    const [isLoading, setIsLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<string>('all')

    useEffect(() => {
        const loadProducts = async () => {
            console.log('🔄 Загрузка продуктов...')
            setIsLoading(true)

            try {
                const productDtos = await productsApi.getProducts()
                console.log('✅ Получены продукты:', productDtos.length)

                const convertedProducts = productDtos.map(dto => mapDtoToProduct(dto))
                setProducts(convertedProducts)

            } catch (error) {
                console.error('❌ Ошибка загрузки:', error)
            } finally {
                setIsLoading(false)
            }
        }

        loadProducts()
    }, [setProducts, setLoading])

    // Фильтрация продуктов
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === 'all' ||
            product.categoryName === selectedCategory

        return matchesSearch && matchesCategory
    })

    // Получаем уникальные категории
    const categories = ['all', ...new Set(products.map(p => p.categoryName))]

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <div className="container mx-auto px-4 py-16">
                    <div className="flex flex-col items-center justify-center">
                        <Loader2 className="h-12 w-12 animate-spin text-green-600" />
                        <p className="mt-4 text-lg text-gray-600">Загрузка каталога...</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-12">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Свежие фермерские продукты</h1>
                    <p className="text-xl opacity-90 mb-8 max-w-2xl">
                        Прямые поставки от местных фермеров. Органика, качество, свежесть.
                    </p>

                    {/* Поиск и фильтры */}
                    <div className="bg-white rounded-xl p-4 shadow-lg max-w-4xl">
                        <div className="flex flex-col md:flex-row gap-4">
                            {/* Поле поиска */}
                            <div className="flex-1 relative">
                                <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Поиск продуктов..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>

                            {/* Фильтр по категориям */}
                            <div className="relative">
                                <Filter className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="w-full md:w-64 pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
                                >
                                    {categories.map(category => (
                                        <option key={category} value={category}>
                                            {category === 'all' ? 'Все категории' : category}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Основной контент */}
            <div className="container mx-auto px-4 py-8">
                {/* Статистика */}
                <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            Каталог продуктов
                        </h2>
                        <p className="text-gray-600">
                            {filteredProducts.length} {getProductCountText(filteredProducts.length)}
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-500">
                            Сортировать:
                        </span>
                        <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500">
                            <option>По популярности</option>
                            <option>По цене (возрастание)</option>
                            <option>По цене (убывание)</option>
                            <option>По новизне</option>
                        </select>
                    </div>
                </div>

                {/* Сетка продуктов */}
                {filteredProducts.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
                            <Search className="h-10 w-10 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            Продукты не найдены
                        </h3>
                        <p className="text-gray-600 mb-6 max-w-md mx-auto">
                            Попробуйте изменить поисковый запрос или выберите другую категорию
                        </p>
                        <button
                            onClick={() => {
                                setSearchTerm('')
                                setSelectedCategory('all')
                            }}
                            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                            Сбросить фильтры
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    className="hover:scale-[1.02] transition-transform duration-200"
                                />
                            ))}
                        </div>

                        {/* Пагинация (если нужно) */}
                        <div className="mt-12 flex justify-center">
                            <nav className="flex items-center gap-2">
                                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50">
                                    ← Предыдущая
                                </button>
                                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                                    1
                                </button>
                                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                                    2
                                </button>
                                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                                    3
                                </button>
                                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                                    Следующая →
                                </button>
                            </nav>
                        </div>
                    </>
                )}

                {/* Преимущества */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center p-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                            <span className="text-2xl">🚚</span>
                        </div>
                        <h3 className="font-bold text-lg mb-2">Быстрая доставка</h3>
                        <p className="text-gray-600">Доставляем в течение 24 часов по Москве</p>
                    </div>

                    <div className="text-center p-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                            <span className="text-2xl">🌿</span>
                        </div>
                        <h3 className="font-bold text-lg mb-2">100% органик</h3>
                        <p className="text-gray-600">Все продукты от проверенных фермеров</p>
                    </div>

                    <div className="text-center p-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                            <span className="text-2xl">💰</span>
                        </div>
                        <h3 className="font-bold text-lg mb-2">Лучшие цены</h3>
                        <p className="text-gray-600">Прямые поставки без наценок посредников</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Вспомогательная функция для склонения
function getProductCountText(count: number): string {
    if (count === 1) return 'товар'
    if (count >= 2 && count <= 4) return 'товара'
    return 'товаров'
}