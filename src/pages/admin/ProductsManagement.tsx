// src/pages/admin/ProductsManagement.tsx
import { useState, useEffect } from 'react'
import { useRequireAdmin } from '@/hooks/useRequireAdmin'
import { useAdminStore } from '@/store/adminStore'
import { useCategoriesStore } from '@/store/categoriesStore'
import { ProductDto, CreateProductDto, UpdateProductDto, ProductStatus } from '@/types/backend'
import { Plus, Search, Edit, Trash2, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import ProductForm from '@/components/admin/ProductForm'
import ConfirmDialog from '@/components/ui/ConfirmDialog'

export default function ProductsManagement() {
    useRequireAdmin()

    const {
        products,
        isLoading,
        error,
        fetchProducts,
        createProduct,
        updateProduct,
        deleteProduct
    } = useAdminStore()

    const { categories, fetchCategories } = useCategoriesStore()

    const [search, setSearch] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<string>('all')
    const [selectedStatus, setSelectedStatus] = useState<string>('all')
    const [page, setPage] = useState(1)
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [editingProduct, setEditingProduct] = useState<ProductDto | null>(null)
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)

    const pageSize = 10

    useEffect(() => {
        fetchProducts()
        fetchCategories()
    }, [fetchProducts, fetchCategories])

    // Фильтрация продуктов
    const filteredProducts = products.filter(product => {
        const matchesSearch = search === '' ||
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            product.description?.toLowerCase().includes(search.toLowerCase())

        const matchesCategory = selectedCategory === 'all' ||
            product.categoryId.toString() === selectedCategory

        const matchesStatus = selectedStatus === 'all' ||
            product.status === selectedStatus

        return matchesSearch && matchesCategory && matchesStatus
    })

    // Пагинация
    const totalPages = Math.ceil(filteredProducts.length / pageSize)
    const paginatedProducts = filteredProducts.slice(
        (page - 1) * pageSize,
        page * pageSize
    )

    const handleCreateProduct = async (data: CreateProductDto) => {
        try {
            await createProduct(data)
            setIsFormOpen(false)
        } catch (error) {
            console.error('Failed to create product:', error)
        }
    }

    const handleUpdateProduct = async (id: number, data: UpdateProductDto) => {
        try {
            await updateProduct(id, data)
            setEditingProduct(null)
        } catch (error) {
            console.error('Failed to update product:', error)
        }
    }

    const handleDeleteProduct = async (id: number) => {
        try {
            await deleteProduct(id)
            setDeleteConfirm(null)
        } catch (error) {
            console.error('Failed to delete product:', error)
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case ProductStatus.Available:
                return 'bg-green-100 text-green-800'
            case ProductStatus.OutOfStock:
                return 'bg-red-100 text-red-800'
            case ProductStatus.ComingSoon:
                return 'bg-blue-100 text-blue-800'
            case ProductStatus.Discontinued:
                return 'bg-gray-100 text-gray-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    if (isLoading && products.length === 0) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Загрузка продуктов...</p>
                </div>
            </div>
        )
    }

    return (
        <div>
            {/* Заголовок и кнопка добавления */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Управление продуктами</h1>
                    <p className="text-gray-600">
                        {products.length} продуктов в системе
                    </p>
                </div>
                <button
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                    <Plus className="h-4 w-4" />
                    Добавить продукт
                </button>
            </div>

            {/* Сообщение об ошибке */}
            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                </div>
            )}

            {/* Фильтры */}
            <div className="bg-white border rounded-xl p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Поиск */}
                    <div className="md:col-span-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Поиск по названию или описанию..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Фильтр по категории */}
                    <div>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                            <option value="all">Все категории</option>
                            {categories.map(category => (
                                <option key={category.categoryId} value={category.categoryId}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Фильтр по статусу */}
                    <div>
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                            <option value="all">Все статусы</option>
                            {Object.values(ProductStatus).map(status => (
                                <option key={status} value={status}>
                                    {status === ProductStatus.Available && 'В наличии'}
                                    {status === ProductStatus.OutOfStock && 'Нет в наличии'}
                                    {status === ProductStatus.ComingSoon && 'Скоро в продаже'}
                                    {status === ProductStatus.Discontinued && 'Снят с продажи'}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Таблица продуктов */}
            <div className="bg-white border rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left p-4 font-medium text-gray-700">Продукт</th>
                                <th className="text-left p-4 font-medium text-gray-700">Категория</th>
                                <th className="text-left p-4 font-medium text-gray-700">Цена</th>
                                <th className="text-left p-4 font-medium text-gray-700">Остаток</th>
                                <th className="text-left p-4 font-medium text-gray-700">Статус</th>
                                <th className="text-left p-4 font-medium text-gray-700">Действия</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {paginatedProducts.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-500">
                                        <div className="text-4xl mb-2">📦</div>
                                        <p>Продуктов не найдено</p>
                                        {search || selectedCategory !== 'all' || selectedStatus !== 'all' ? (
                                            <button
                                                onClick={() => {
                                                    setSearch('')
                                                    setSelectedCategory('all')
                                                    setSelectedStatus('all')
                                                }}
                                                className="mt-4 text-green-600 hover:text-green-700"
                                            >
                                                Сбросить фильтры
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => setIsFormOpen(true)}
                                                className="mt-4 text-green-600 hover:text-green-700"
                                            >
                                                Добавить первый продукт
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ) : (
                                paginatedProducts.map(product => (
                                    <tr key={product.productId} className="hover:bg-gray-50">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                                                    <span className="text-gray-500">🍎</span>
                                                </div>
                                                <div>
                                                    <div className="font-medium">{product.name}</div>
                                                    <div className="text-sm text-gray-600">
                                                        ID: {product.productId}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            {product.categoryName}
                                        </td>
                                        <td className="p-4">
                                            <span className="font-semibold">
                                                ₽ {product.basePrice.toFixed(2)}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-xs ${product.currentStock > 20
                                                    ? 'bg-green-100 text-green-800'
                                                    : product.currentStock > 0
                                                        ? 'bg-yellow-100 text-yellow-800'
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                {product.currentStock} шт.
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(product.status)}`}>
                                                {product.status === ProductStatus.Available && 'В наличии'}
                                                {product.status === ProductStatus.OutOfStock && 'Нет в наличии'}
                                                {product.status === ProductStatus.ComingSoon && 'Скоро в продаже'}
                                                {product.status === ProductStatus.Discontinued && 'Снят с продажи'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => window.open(`/products/${product.productId}`, '_blank')}
                                                    className="p-2 hover:bg-gray-100 rounded transition-colors"
                                                    title="Просмотреть"
                                                >
                                                    <Eye className="h-4 w-4 text-gray-600" />
                                                </button>
                                                <button
                                                    onClick={() => setEditingProduct(product)}
                                                    className="p-2 hover:bg-blue-50 rounded transition-colors"
                                                    title="Редактировать"
                                                >
                                                    <Edit className="h-4 w-4 text-blue-600" />
                                                </button>
                                                <button
                                                    onClick={() => setDeleteConfirm(product.productId)}
                                                    className="p-2 hover:bg-red-50 rounded transition-colors"
                                                    title="Удалить"
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-600" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Пагинация */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between p-4 border-t">
                        <div className="text-sm text-gray-600">
                            Показано {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, filteredProducts.length)} из {filteredProducts.length}
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="p-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let pageNum: number = i + 1 // Объявляем тип

                                if (totalPages <= 5) {
                                    pageNum = i + 1
                                } else if (page <= 3) {
                                    pageNum = i + 1
                                } else if (page >= totalPages - 2) {
                                    pageNum = totalPages - 4 + i
                                } else {
                                    pageNum = page - 2 + i
                                }

                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => setPage(pageNum)}
                                        className={`px-3 py-1 border rounded-lg ${page === pageNum
                                                ? 'bg-green-600 text-white border-green-600'
                                                : 'hover:bg-gray-50'
                                            }`}
                                    >
                                        {pageNum}
                                    </button>
                                )
                            })}
                            <button
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="p-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Форма создания/редактирования продукта */}
            {(isFormOpen || editingProduct) && (
                <ProductForm
                    product={editingProduct || undefined}
                    onSubmit={async (data: CreateProductDto | UpdateProductDto) => {
                        if (editingProduct) {
                            await handleUpdateProduct(editingProduct.productId, data as UpdateProductDto)
                        } else {
                            await handleCreateProduct(data as CreateProductDto)
                        }
                    }}
                    onClose={() => {
                        setIsFormOpen(false)
                        setEditingProduct(null)
                    }}
                />
            )}

            {/* Диалог подтверждения удаления */}
            {deleteConfirm && (
                <ConfirmDialog
                    title="Удалить продукт?"
                    message="Вы уверены, что хотите удалить этот продукт? Это действие нельзя отменить."
                    confirmText="Удалить"
                    cancelText="Отмена"
                    onConfirm={() => handleDeleteProduct(deleteConfirm)}
                    onCancel={() => setDeleteConfirm(null)}
                    variant="danger"
                />
            )}
        </div>
    )
}