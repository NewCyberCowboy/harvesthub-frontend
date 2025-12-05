import { useEffect, useMemo } from 'react'
import { useRequireAdmin } from '@/hooks/useRequireAdmin'
import { useAdminStore } from '@/store/adminStore'
import { Package, ShoppingCart, Users, Star, TrendingUp, DollarSign, AlertCircle, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AdminDashboard() {
    useRequireAdmin()

    const {
        products,
        orders,
        categories,
        pendingReviews,
        fetchProducts,
        fetchOrders,
        fetchCategories,
        fetchPendingReviews
    } = useAdminStore()

    useEffect(() => {
        fetchProducts()
        fetchOrders()
        fetchCategories()
        fetchPendingReviews()
    }, [fetchProducts, fetchOrders, fetchCategories, fetchPendingReviews])

    // Используем useMemo для вычисления статистики
    const stats = useMemo(() => {
        if (orders.length === 0) {
            return {
                totalRevenue: 0,
                averageOrderValue: 0,
                pendingOrders: 0,
                lowStockProducts: 0
            }
        }

        const revenue = orders.reduce((sum, order) => sum + order.totalAmount, 0)
        const avgOrderValue = revenue / orders.length
        const pendingOrders = orders.filter(order =>
            order.status === 'Pending' || order.status === 'Processing'
        ).length
        const lowStockProducts = products.filter(product =>
            product.currentStock < 10 && product.currentStock > 0
        ).length

        return {
            totalRevenue: revenue,
            averageOrderValue: avgOrderValue,
            pendingOrders,
            lowStockProducts
        }
    }, [orders, products])

    const getQuickStats = () => [
        {
            title: 'Всего продуктов',
            value: products.length,
            icon: Package,
            color: 'bg-blue-100 text-blue-600',
            link: '/admin/products'
        },
        {
            title: 'Всего заказов',
            value: orders.length,
            icon: ShoppingCart,
            color: 'bg-green-100 text-green-600',
            link: '/admin/orders'
        },
        {
            title: 'Категории',
            value: categories.length,
            icon: Users,
            color: 'bg-purple-100 text-purple-600',
            link: '/admin/categories'
        },
        {
            title: 'Отзывы на модерации',
            value: pendingReviews.length,
            icon: Star,
            color: 'bg-yellow-100 text-yellow-600',
            link: '/admin/reviews'
        }
    ]

    const getRevenueStats = () => [
        {
            title: 'Общая выручка',
            value: `₽ ${stats.totalRevenue.toLocaleString('ru-RU', { minimumFractionDigits: 2 })}`,
            icon: DollarSign,
            color: 'bg-green-100 text-green-600',
            trend: '+12.5%'
        },
        {
            title: 'Средний чек',
            value: `₽ ${stats.averageOrderValue.toFixed(2)}`,
            icon: TrendingUp,
            color: 'bg-blue-100 text-blue-600',
            trend: '+8.2%'
        },
        {
            title: 'Заказы в обработке',
            value: stats.pendingOrders,
            icon: AlertCircle,
            color: 'bg-yellow-100 text-yellow-600',
            trend: stats.pendingOrders > 5 ? 'Требуют внимания' : 'В норме'
        },
        {
            title: 'Товары с низким запасом',
            value: stats.lowStockProducts,
            icon: Package,
            color: 'bg-red-100 text-red-600',
            trend: stats.lowStockProducts > 0 ? 'Пополнить запасы' : 'В норме'
        }
    ]

    const getRecentActivity = () => [
        {
            type: 'order',
            title: 'Новый заказ',
            description: 'Заказ #ORD-2023-001 оформлен',
            time: '5 минут назад',
            color: 'bg-green-500'
        },
        {
            type: 'product',
            title: 'Добавлен продукт',
            description: 'Новый продукт "Органические яблоки" добавлен',
            time: '2 часа назад',
            color: 'bg-blue-500'
        },
        {
            type: 'review',
            title: 'Новый отзыв',
            description: 'Получен новый отзыв на продукт "Свежие помидоры"',
            time: '4 часа назад',
            color: 'bg-yellow-500'
        },
        {
            type: 'user',
            title: 'Новый пользователь',
            description: 'Новый пользователь зарегистрировался',
            time: '1 день назад',
            color: 'bg-purple-500'
        }
    ]

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Административная панель</h1>
                <p className="text-gray-600">Обзор и статистика платформы HarvestHub</p>
            </div>

            {/* Быстрая статистика */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {getQuickStats().map((stat, index) => (
                    <Link
                        key={index}
                        to={stat.link}
                        className="bg-white border rounded-xl p-6 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-2 rounded-lg ${stat.color}`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                            {stat.value > 0 && stat.link === '/admin/reviews' && (
                                <span className="text-sm font-medium text-red-600">
                                    {stat.value} новых
                                </span>
                            )}
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-gray-900">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-600">{stat.title}</div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Статистика доходов */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-white border rounded-xl p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Финансовая статистика</h2>
                    <div className="space-y-6">
                        {getRevenueStats().map((stat, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${stat.color}`}>
                                        <stat.icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-gray-900">
                                            {stat.title}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            {stat.value}
                                        </div>
                                    </div>
                                </div>
                                <div className={`text-sm font-medium ${stat.trend.includes('+')
                                        ? 'text-green-600'
                                        : stat.trend.includes('Требует') || stat.trend.includes('Пополнить')
                                            ? 'text-red-600'
                                            : 'text-gray-600'
                                    }`}>
                                    {stat.trend}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Быстрые действия */}
                <div className="bg-white border rounded-xl p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Быстрые действия</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <Link
                            to="/admin/products"
                            className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <Package className="h-8 w-8 text-blue-600 mb-2" />
                            <div className="text-sm font-medium">Добавить продукт</div>
                        </Link>
                        <Link
                            to="/admin/orders"
                            className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <ShoppingCart className="h-8 w-8 text-green-600 mb-2" />
                            <div className="text-sm font-medium">Просмотр заказов</div>
                        </Link>
                        <Link
                            to="/admin/categories"
                            className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <Users className="h-8 w-8 text-purple-600 mb-2" />
                            <div className="text-sm font-medium">Добавить категорию</div>
                        </Link>
                        <Link
                            to="/admin/reviews"
                            className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            <Star className="h-8 w-8 text-yellow-600 mb-2" />
                            <div className="text-sm font-medium">Модерация отзывов</div>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Последние действия */}
            <div className="bg-white border rounded-xl p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Последние действия</h2>
                <div className="space-y-4">
                    {getRecentActivity().map((activity, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg">
                            <div className={`w-3 h-3 rounded-full ${activity.color}`}></div>
                            <div className="flex-1">
                                <div className="font-medium">{activity.title}</div>
                                <div className="text-sm text-gray-600">{activity.description}</div>
                            </div>
                            <div className="text-sm text-gray-500">{activity.time}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Примечания */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                        <div className="font-medium text-blue-800">Что можно сделать в панели управления:</div>
                        <ul className="mt-2 text-sm text-blue-700 space-y-1">
                            <li>• Управляйте товарами: добавляйте, редактируйте, удаляйте</li>
                            <li>• Просматривайте и обрабатывайте заказы</li>
                            <li>• Модерируйте отзывы покупателей</li>
                            <li>• Управляйте категориями товаров</li>
                            <li>• Следите за статистикой продаж</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}