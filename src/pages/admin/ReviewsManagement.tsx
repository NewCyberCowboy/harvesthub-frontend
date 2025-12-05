import { useState, useEffect } from 'react'
import { useRequireAdmin } from '@/hooks/useRequireAdmin'
import { useAdminStore } from '@/store/adminStore'
import { ReviewDto } from '@/types/backend'
import { Search, Star, ThumbsUp, ThumbsDown, MessageSquare, User, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

export default function ReviewsManagement() {
    useRequireAdmin()

    const {
        pendingReviews,
        isLoading,
        error,
        fetchPendingReviews,
        approveReview,
        rejectReview
    } = useAdminStore()

    const [search, setSearch] = useState('')
    const [selectedReview, setSelectedReview] = useState<ReviewDto | null>(null)

    useEffect(() => {
        fetchPendingReviews()
    }, [fetchPendingReviews])

    // Фильтрация отзывов
    const filteredReviews = pendingReviews.filter(review =>
        search === '' ||
        review.customerName?.toLowerCase().includes(search.toLowerCase()) ||
        review.comment?.toLowerCase().includes(search.toLowerCase())
    )

    const handleApprove = async (id: number) => {
        try {
            await approveReview(id)
        } catch (error) {
            console.error('Failed to approve review:', error)
        }
    }

    const handleReject = async (id: number) => {
        try {
            await rejectReview(id)
        } catch (error) {
            console.error('Failed to reject review:', error)
        }
    }

    const formatDate = (dateString: string) => {
        return format(new Date(dateString), 'dd.MM.yyyy HH:mm', { locale: ru })
    }

    const renderStars = (rating: number) => {
        return (
            <div className="flex">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`h-4 w-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                ))}
            </div>
        )
    }

    if (isLoading && pendingReviews.length === 0) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Загрузка отзывов...</p>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Модерация отзывов</h1>
                    <p className="text-gray-600">
                        {pendingReviews.length} отзывов ожидают модерации
                    </p>
                </div>
            </div>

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
                        placeholder="Поиск по имени клиента или комментарию..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Список отзывов */}
            <div className="bg-white border rounded-xl overflow-hidden">
                {filteredReviews.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        <div className="text-4xl mb-2">✅</div>
                        <p className="text-lg font-medium mb-2">Все отзывы проверены!</p>
                        <p className="text-gray-600">Нет отзывов, ожидающих модерации</p>
                    </div>
                ) : (
                    <div className="divide-y">
                        {filteredReviews.map(review => (
                            <div key={review.reviewId} className="p-6 hover:bg-gray-50">
                                <div className="flex flex-col lg:flex-row gap-6">
                                    {/* Информация о клиенте и оценке */}
                                    <div className="lg:w-1/4">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                <User className="h-5 w-5 text-green-600" />
                                            </div>
                                            <div>
                                                <div className="font-medium">
                                                    {review.customerName || 'Анонимный пользователь'}
                                                </div>
                                                <div className="text-sm text-gray-600">
                                                    Заказ #{review.orderId}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <div className="text-sm text-gray-600 mb-1">Оценка</div>
                                            <div className="flex items-center gap-2">
                                                {renderStars(review.rating)}
                                                <span className="text-lg font-semibold">{review.rating}.0</span>
                                            </div>
                                        </div>

                                        <div className="text-sm text-gray-600">
                                            <Calendar className="inline h-3 w-3 mr-1" />
                                            {formatDate(review.createdAt)}
                                        </div>
                                    </div>

                                    {/* Комментарий */}
                                    <div className="lg:w-2/4">
                                        <div className="flex items-start gap-2 mb-2">
                                            <MessageSquare className="h-4 w-4 text-gray-400 mt-1" />
                                            <div className="text-sm text-gray-600">Комментарий:</div>
                                        </div>
                                        <div className="p-3 bg-gray-50 rounded-lg">
                                            {review.comment || (
                                                <span className="text-gray-400 italic">
                                                    Пользователь не оставил комментарий
                                                </span>
                                            )}
                                        </div>

                                        {!review.comment && (
                                            <div className="mt-2 text-xs text-gray-500">
                                                Можно отклонить автоматически
                                            </div>
                                        )}
                                    </div>

                                    {/* Действия */}
                                    <div className="lg:w-1/4 flex flex-col justify-center gap-3">
                                        <button
                                            onClick={() => handleApprove(review.reviewId)}
                                            className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                        >
                                            <ThumbsUp className="h-4 w-4" />
                                            Одобрить
                                        </button>

                                        <button
                                            onClick={() => handleReject(review.reviewId)}
                                            className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                        >
                                            <ThumbsDown className="h-4 w-4" />
                                            Отклонить
                                        </button>

                                        <button
                                            onClick={() => setSelectedReview(review)}
                                            className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
                                        >
                                            Подробнее
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Модальное окно с деталями отзыва */}
            {selectedReview && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold">Детали отзыва</h2>
                                <button
                                    onClick={() => setSelectedReview(null)}
                                    className="p-2 hover:bg-gray-100 rounded"
                                >
                                    ✕
                                </button>
                            </div>

                            <div className="space-y-4">
                                {/* Клиент */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Клиент
                                    </label>
                                    <div className="p-2 bg-gray-50 rounded-lg">
                                        {selectedReview.customerName || 'Анонимный пользователь'}
                                    </div>
                                </div>

                                {/* Оценка */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Оценка
                                    </label>
                                    <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                                        {renderStars(selectedReview.rating)}
                                        <span className="text-xl font-bold">{selectedReview.rating}.0</span>
                                    </div>
                                </div>

                                {/* Заказ */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Заказ
                                    </label>
                                    <div className="p-2 bg-gray-50 rounded-lg">
                                        Номер заказа: #{selectedReview.orderId}
                                    </div>
                                </div>

                                {/* Дата */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Дата отзыва
                                    </label>
                                    <div className="p-2 bg-gray-50 rounded-lg">
                                        {formatDate(selectedReview.createdAt)}
                                    </div>
                                </div>

                                {/* Комментарий */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Комментарий
                                    </label>
                                    <div className="p-3 bg-blue-50 rounded-lg min-h-[100px]">
                                        {selectedReview.comment || (
                                            <span className="text-gray-400 italic">
                                                Пользователь не оставил комментарий
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Статус */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Текущий статус
                                    </label>
                                    <div className="p-2 bg-yellow-50 rounded-lg text-yellow-800">
                                        ⏳ Ожидает модерации
                                    </div>
                                </div>
                            </div>

                            {/* Кнопки действий */}
                            <div className="flex gap-3 mt-6 pt-6 border-t">
                                <button
                                    onClick={() => {
                                        handleApprove(selectedReview.reviewId)
                                        setSelectedReview(null)
                                    }}
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                >
                                    <ThumbsUp className="h-4 w-4" />
                                    Одобрить отзыв
                                </button>

                                <button
                                    onClick={() => {
                                        handleReject(selectedReview.reviewId)
                                        setSelectedReview(null)
                                    }}
                                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                >
                                    <ThumbsDown className="h-4 w-4" />
                                    Отклонить отзыв
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}