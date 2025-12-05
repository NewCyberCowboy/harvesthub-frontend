import { useState, useEffect } from 'react'
import { useRequireAdmin } from '@/hooks/useRequireAdmin'
import { useAdminStore } from '@/store/adminStore'
import { OrderDto, OrderStatus } from '@/types/backend'
import { Search, Filter, Eye, Package, Truck, CheckCircle, XCircle, Clock } from 'lucide-react'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

export default function OrdersManagement() {
    useRequireAdmin()

    const {
        orders,
        isLoading,
        error,
        fetchOrders,
        updateOrderStatus
    } = useAdminStore()

    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState<string>('all')
    const [dateFilter, setDateFilter] = useState<string>('all')
    const [selectedOrder, setSelectedOrder] = useState<OrderDto | null>(null)

    useEffect(() => {
        fetchOrders()
    }, [fetchOrders])

    // Фильтрация заказов
    const filteredOrders = orders.filter(order => {
        const matchesSearch = search === '' ||
            order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
            order.deliveryAddress.toLowerCase().includes(search.toLowerCase())

        const matchesStatus = statusFilter === 'all' || order.status === statusFilter

        // Фильтрация по дате
        const matchesDate = () => {
            if (dateFilter === 'all') return true

            const orderDate = new Date(order.createdAt)
            const now = new Date()
            const diffTime = now.getTime() - orderDate.getTime()
            const diffDays = diffTime / (1000 * 60 * 60 * 24)

            switch (dateFilter) {
                case 'today': return diffDays < 1
                case 'week': return diffDays < 7
                case 'month': return diffDays < 30
                default: return true
            }
        }

        return matchesSearch && matchesStatus && matchesDate()
    })

    const handleUpdateStatus = async (orderId: number, status: string) => {
        try {
            await updateOrderStatus(orderId, { status })
        } catch (error) {
            console.error('Failed to update order status:', error)
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case OrderStatus.Pending:
                return <Clock className="h-4 w-4 text-yellow-600" />
            case OrderStatus.Confirmed:
                return <CheckCircle className="h-4 w-4 text-blue-600" />
            case OrderStatus.Processing:
                return <Package className="h-4 w-4 text-purple-600" />
            case OrderStatus.Shipped:
                return <Truck className="h-4 w-4 text-orange-600" />
            case OrderStatus.Delivered:
                return <CheckCircle className="h-4 w-4 text-green-600" />
            case OrderStatus.Cancelled:
                return <XCircle className="h-4 w-4 text-red-600" />
            default:
                return <Clock className="h-4 w-4 text-gray-600" />
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case OrderStatus.Pending:
                return 'bg-yellow-100 text-yellow-800'
            case OrderStatus.Confirmed:
                return 'bg-blue-100 text-blue-800'
            case OrderStatus.Processing:
                return 'bg-purple-100 text-purple-800'
            case OrderStatus.Shipped:
                return 'bg-orange-100 text-orange-800'
            case OrderStatus.Delivered:
                return 'bg-green-100 text-green-800'
            case OrderStatus.Cancelled:
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    const formatDate = (dateString: string) => {
        return format(new Date(dateString), 'dd.MM.yyyy HH:mm', { locale: ru })
    }


    if (isLoading && orders.length === 0) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Загрузка заказов...</p>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Управление заказами</h1>
                    <p className="text-gray-600">
                        {orders.length} заказов в системе
                    </p>
                </div>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                </div>
            )}

            {/* Фильтры */}
            <div className="bg-white border rounded-xl p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Поиск */}
                    <div>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Поиск по номеру или адресу..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Фильтр по статусу */}
                    <div>
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                                <option value="all">Все статусы</option>
                                {Object.values(OrderStatus).map(status => (
                                    <option key={status} value={status}>
                                        {status === OrderStatus.Pending && 'Ожидание'}
                                        {status === OrderStatus.Confirmed && 'Подтвержден'}
                                        {status === OrderStatus.Processing && 'В обработке'}
                                        {status === OrderStatus.Shipped && 'Отправлен'}
                                        {status === OrderStatus.Delivered && 'Доставлен'}
                                        {status === OrderStatus.Cancelled && 'Отменен'}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Фильтр по дате */}
                    <div>
                        <select
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                            <option value="all">За все время</option>
                            <option value="today">Сегодня</option>
                            <option value="week">За неделю</option>
                            <option value="month">За месяц</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Таблица заказов */}
            <div className="bg-white border rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left p-4 font-medium text-gray-700">Заказ</th>
                                <th className="text-left p-4 font-medium text-gray-700">Дата</th>
                                <th className="text-left p-4 font-medium text-gray-700">Адрес доставки</th>
                                <th className="text-left p-4 font-medium text-gray-700">Сумма</th>
                                <th className="text-left p-4 font-medium text-gray-700">Статус</th>
                                <th className="text-left p-4 font-medium text-gray-700">Действия</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {filteredOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-500">
                                        <div className="text-4xl mb-2">📦</div>
                                        <p>Заказов не найдено</p>
                                        {search || statusFilter !== 'all' || dateFilter !== 'all' ? (
                                            <button
                                                onClick={() => {
                                                    setSearch('')
                                                    setStatusFilter('all')
                                                    setDateFilter('all')
                                                }}
                                                className="mt-4 text-green-600 hover:text-green-700"
                                            >
                                                Сбросить фильтры
                                            </button>
                                        ) : null}
                                    </td>
                                </tr>
                            ) : (
                                filteredOrders.map(order => (
                                    <tr key={order.orderId} className="hover:bg-gray-50">
                                        <td className="p-4">
                                            <div className="font-medium">#{order.orderNumber}</div>
                                            <div className="text-sm text-gray-600">
                                                {order.items.length} товар(ов)
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            {formatDate(order.createdAt)}
                                        </td>
                                        <td className="p-4">
                                            <div className="max-w-xs truncate">
                                                {order.deliveryAddress}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="font-semibold">
                                                ₽ {order.totalAmount.toFixed(2)}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                {getStatusIcon(order.status)}
                                                <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                                                    {order.status === OrderStatus.Pending && 'Ожидание'}
                                                    {order.status === OrderStatus.Confirmed && 'Подтвержден'}
                                                    {order.status === OrderStatus.Processing && 'В обработке'}
                                                    {order.status === OrderStatus.Shipped && 'Отправлен'}
                                                    {order.status === OrderStatus.Delivered && 'Доставлен'}
                                                    {order.status === OrderStatus.Cancelled && 'Отменен'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => setSelectedOrder(order)}
                                                    className="flex items-center gap-1 px-3 py-1 border rounded-lg hover:bg-gray-50"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                    Детали
                                                </button>
                                                <select
                                                    value={order.status}
                                                    onChange={(e) => handleUpdateStatus(order.orderId, e.target.value)}
                                                    className="px-3 py-1 border rounded-lg bg-white"
                                                >
                                                    {Object.values(OrderStatus).map(status => (
                                                        <option key={status} value={status}>
                                                            {status === OrderStatus.Pending && 'Ожидание'}
                                                            {status === OrderStatus.Confirmed && 'Подтвержден'}
                                                            {status === OrderStatus.Processing && 'В обработке'}
                                                            {status === OrderStatus.Shipped && 'Отправлен'}
                                                            {status === OrderStatus.Delivered && 'Доставлен'}
                                                            {status === OrderStatus.Cancelled && 'Отменен'}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Модальное окно с деталями заказа */}
            {selectedOrder && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-bold">Заказ #{selectedOrder.orderNumber}</h2>
                                    <p className="text-gray-600">
                                        {formatDate(selectedOrder.createdAt)}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="p-2 hover:bg-gray-100 rounded"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Детали заказа */}
                            <div className="space-y-6">
                                {/* Статус и сумма */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Статус заказа
                                        </label>
                                        <div className={`px-3 py-2 rounded-lg inline-block ${getStatusColor(selectedOrder.status)}`}>
                                            {selectedOrder.status === OrderStatus.Pending && 'Ожидание'}
                                            {selectedOrder.status === OrderStatus.Confirmed && 'Подтвержден'}
                                            {selectedOrder.status === OrderStatus.Processing && 'В обработке'}
                                            {selectedOrder.status === OrderStatus.Shipped && 'Отправлен'}
                                            {selectedOrder.status === OrderStatus.Delivered && 'Доставлен'}
                                            {selectedOrder.status === OrderStatus.Cancelled && 'Отменен'}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Общая сумма
                                        </label>
                                        <div className="text-2xl font-bold text-green-600">
                                            ₽ {selectedOrder.totalAmount.toFixed(2)}
                                        </div>
                                    </div>
                                </div>

                                {/* Адрес доставки */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Адрес доставки
                                    </label>
                                    <div className="p-3 bg-gray-50 rounded-lg">
                                        {selectedOrder.deliveryAddress}
                                    </div>
                                </div>

                                {/* Комментарий к заказу */}
                                {selectedOrder.customerNotes && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Комментарий клиента
                                        </label>
                                        <div className="p-3 bg-blue-50 rounded-lg">
                                            {selectedOrder.customerNotes}
                                        </div>
                                    </div>
                                )}

                                {/* Товары в заказе */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        Товары в заказе ({selectedOrder.items.length})
                                    </label>
                                    <div className="space-y-3">
                                        {selectedOrder.items.map((item, index) => (
                                            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                                <div>
                                                    <div className="font-medium">
                                                        Товар ID: {item.productId}
                                                    </div>
                                                    <div className="text-sm text-gray-600">
                                                        Количество: {item.quantity}
                                                    </div>
                                                </div>
                                                <div className="text-lg font-semibold">
                                                    ₽ {(item.price * item.quantity).toFixed(2)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* История статусов */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        История статусов
                                    </label>
                                    <div className="space-y-2">
                                        {selectedOrder.statusHistory?.map((history, index) => (
                                            <div key={index} className="flex items-center gap-3 p-2 border rounded-lg">
                                                <div className={`w-3 h-3 rounded-full ${getStatusColor(history.status).split(' ')[0]}`}></div>
                                                <div className="flex-1">
                                                    <div className="font-medium">
                                                        {history.status === OrderStatus.Pending && 'Ожидание'}
                                                        {history.status === OrderStatus.Confirmed && 'Подтвержден'}
                                                        {history.status === OrderStatus.Processing && 'В обработке'}
                                                        {history.status === OrderStatus.Shipped && 'Отправлен'}
                                                        {history.status === OrderStatus.Delivered && 'Доставлен'}
                                                        {history.status === OrderStatus.Cancelled && 'Отменен'}
                                                    </div>
                                                    <div className="text-sm text-gray-600">
                                                        {formatDate(history.changedAt)}
                                                    </div>
                                                </div>
                                                {history.notes && (
                                                    <div className="text-sm text-gray-600">
                                                        {history.notes}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Кнопки */}
                            <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                                >
                                    Закрыть
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}