import { useState, useEffect } from 'react'
import { useRequireAdmin } from '@/hooks/useRequireAdmin'
import { useAdminStore } from '@/store/adminStore'
import { CategoryDto, CreateCategoryDto, UpdateCategoryDto } from '@/types/backend'
import { Plus, Search, Edit, Trash2, FolderTree, ChevronDown, ChevronRight } from 'lucide-react'
import CategoryForm from '@/components/admin/CategoryForm'
import ConfirmDialog from '@/components/ui/ConfirmDialog'

export default function CategoriesManagement() {
    useRequireAdmin()

    const {
        categories,
        isLoading,
        error,
        fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory
    } = useAdminStore()

    const [search, setSearch] = useState('')
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [editingCategory, setEditingCategory] = useState<CategoryDto | null>(null)
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
    const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set())
    const [viewMode, setViewMode] = useState<'list' | 'tree'>('list')

    useEffect(() => {
        fetchCategories()
    }, [fetchCategories])

    // Фильтрация категорий
    const filteredCategories = categories.filter(category =>
        search === '' ||
        category.name.toLowerCase().includes(search.toLowerCase()) ||
        category.description?.toLowerCase().includes(search.toLowerCase())
    )

    // Рекурсивная функция для отображения дерева
    const renderCategoryTree = (categories: CategoryDto[], parentId?: number, level = 0) => {
        const children = categories.filter(cat => cat.parentId === parentId)

        return children.map(category => {
            const hasChildren = categories.some(cat => cat.parentId === category.categoryId)
            const isExpanded = expandedCategories.has(category.categoryId)

            return (
                <div key={category.categoryId} className="select-none">
                    <div
                        className={`flex items-center p-3 hover:bg-gray-50 border-b ${level > 0 ? 'ml-6' : ''}`}
                        style={{ paddingLeft: `${level * 24 + 12}px` }}
                    >
                        {hasChildren ? (
                            <button
                                onClick={() => toggleExpand(category.categoryId)}
                                className="mr-2 p-1 hover:bg-gray-200 rounded"
                            >
                                {isExpanded ?
                                    <ChevronDown className="h-4 w-4 text-gray-500" /> :
                                    <ChevronRight className="h-4 w-4 text-gray-500" />
                                }
                            </button>
                        ) : (
                            <div className="w-6 mr-2"></div>
                        )}

                        <div className="flex-1">
                            <div className="font-medium">{category.name}</div>
                            {category.description && (
                                <div className="text-sm text-gray-600">{category.description}</div>
                            )}
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => setEditingCategory(category)}
                                className="p-2 hover:bg-blue-50 rounded transition-colors"
                                title="Редактировать"
                            >
                                <Edit className="h-4 w-4 text-blue-600" />
                            </button>
                            <button
                                onClick={() => setDeleteConfirm(category.categoryId)}
                                className="p-2 hover:bg-red-50 rounded transition-colors"
                                title="Удалить"
                            >
                                <Trash2 className="h-4 w-4 text-red-600" />
                            </button>
                        </div>
                    </div>

                    {hasChildren && isExpanded && renderCategoryTree(categories, category.categoryId, level + 1)}
                </div>
            )
        })
    }

    const toggleExpand = (categoryId: number) => {
        setExpandedCategories(prev => {
            const newSet = new Set(prev)
            if (newSet.has(categoryId)) {
                newSet.delete(categoryId)
            } else {
                newSet.add(categoryId)
            }
            return newSet
        })
    }

    const handleCreateCategory = async (data: CreateCategoryDto) => {
        try {
            await createCategory(data)
            setIsFormOpen(false)
        } catch (error) {
            console.error('Failed to create category:', error)
        }
    }

    const handleUpdateCategory = async (id: number, data: UpdateCategoryDto) => {
        try {
            await updateCategory(id, data)
            setEditingCategory(null)
        } catch (error) {
            console.error('Failed to update category:', error)
        }
    }

    const handleDeleteCategory = async (id: number) => {
        try {
            await deleteCategory(id)
            setDeleteConfirm(null)
        } catch (error) {
            console.error('Failed to delete category:', error)
        }
    }

    if (isLoading && categories.length === 0) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Загрузка категорий...</p>
                </div>
            </div>
        )
    }

    return (
        <div>
            {/* Заголовок и кнопки */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Управление категориями</h1>
                    <p className="text-gray-600">
                        {categories.length} категорий в системе
                    </p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setViewMode(viewMode === 'list' ? 'tree' : 'list')}
                        className="flex items-center gap-2 border px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <FolderTree className="h-4 w-4" />
                        {viewMode === 'list' ? 'Дерево' : 'Список'}
                    </button>
                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                        <Plus className="h-4 w-4" />
                        Добавить категорию
                    </button>
                </div>
            </div>

            {/* Сообщение об ошибке */}
            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                </div>
            )}

            {/* Поиск */}
            <div className="bg-white border rounded-xl p-4 mb-6">
                <div className="relative max-w-md">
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

            {/* Таблица категорий */}
            <div className="bg-white border rounded-xl overflow-hidden">
                {viewMode === 'list' ? (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="text-left p-4 font-medium text-gray-700">Категория</th>
                                    <th className="text-left p-4 font-medium text-gray-700">Описание</th>
                                    <th className="text-left p-4 font-medium text-gray-700">Родительская</th>
                                    <th className="text-left p-4 font-medium text-gray-700">Дочерние</th>
                                    <th className="text-left p-4 font-medium text-gray-700">Действия</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {filteredCategories.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-gray-500">
                                            <div className="text-4xl mb-2">📂</div>
                                            <p>Категорий не найдено</p>
                                            {search ? (
                                                <button
                                                    onClick={() => setSearch('')}
                                                    className="mt-4 text-green-600 hover:text-green-700"
                                                >
                                                    Сбросить поиск
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => setIsFormOpen(true)}
                                                    className="mt-4 text-green-600 hover:text-green-700"
                                                >
                                                    Добавить первую категорию
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredCategories.map(category => (
                                        <tr key={category.categoryId} className="hover:bg-gray-50">
                                            <td className="p-4">
                                                <div className="font-medium">{category.name}</div>
                                                <div className="text-sm text-gray-600">
                                                    ID: {category.categoryId}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                {category.description || '-'}
                                            </td>
                                            <td className="p-4">
                                                {category.parentName || 'Корневая'}
                                            </td>
                                            <td className="p-4">
                                                <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                                                    {category.children?.length || 0} дочерних
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => setEditingCategory(category)}
                                                        className="p-2 hover:bg-blue-50 rounded transition-colors"
                                                        title="Редактировать"
                                                    >
                                                        <Edit className="h-4 w-4 text-blue-600" />
                                                    </button>
                                                    <button
                                                        onClick={() => setDeleteConfirm(category.categoryId)}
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
                ) : (
                    // Дерево категорий
                    <div className="divide-y">
                        <div className="p-4 border-b bg-gray-50">
                            <div className="flex items-center">
                                <div className="w-6 mr-2"></div>
                                <div className="flex-1 font-medium">Название категории</div>
                                <div className="w-20"></div>
                            </div>
                        </div>
                        {renderCategoryTree(filteredCategories)}
                        {filteredCategories.length === 0 && (
                            <div className="p-8 text-center text-gray-500">
                                <div className="text-4xl mb-2">📂</div>
                                <p>Категорий не найдено</p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Форма создания/редактирования категории */}
            {(isFormOpen || editingCategory) && (
                <CategoryForm
                    category={editingCategory || undefined}
                    categories={categories}
                    onSubmit={async (data: CreateCategoryDto | UpdateCategoryDto) => {
                        if (editingCategory) {
                            await handleUpdateCategory(editingCategory.categoryId, data as UpdateCategoryDto)
                        } else {
                            await handleCreateCategory(data as CreateCategoryDto)
                        }
                    }}
                    onClose={() => {
                        setIsFormOpen(false)
                        setEditingCategory(null)
                    }}
                />
            )}

            {/* Диалог подтверждения удаления */}
            {deleteConfirm && (
                <ConfirmDialog
                    title="Удалить категорию?"
                    message="Вы уверены, что хотите удалить эту категорию? Все дочерние категории также будут удалены."
                    confirmText="Удалить"
                    cancelText="Отмена"
                    onConfirm={() => handleDeleteCategory(deleteConfirm)}
                    onCancel={() => setDeleteConfirm(null)}
                    variant="danger"
                />
            )}
        </div>
    )
}