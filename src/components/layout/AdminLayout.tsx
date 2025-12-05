// src/components/layout/AdminLayout.tsx
import { Outlet } from 'react-router-dom'
import { useRequireAdmin } from '@/hooks/useRequireAdmin'
import { useAuthStore } from '@/store/auth.store'
import { Menu, X, Package, ShoppingCart, Users, Star, Settings } from 'lucide-react'
import { useState } from 'react'

export default function AdminLayout() {
    useRequireAdmin()
    const { user, isLoading } = useAuthStore()
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const navigation = [
        { name: 'Панель управления', href: '/admin', icon: Settings },
        { name: 'Продукты', href: '/admin/products', icon: Package },
        { name: 'Категории', href: '/admin/categories', icon: Menu },
        { name: 'Заказы', href: '/admin/orders', icon: ShoppingCart },
        { name: 'Отзывы', href: '/admin/reviews', icon: Star },
        { name: 'Пользователи', href: '/admin/users', icon: Users },
    ]

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Мобильная навигация */}
            <div className="lg:hidden">
                <div className="flex items-center justify-between bg-white shadow px-4 py-3">
                    <h1 className="text-lg font-semibold">Админ панель</h1>
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2"
                    >
                        {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {sidebarOpen && (
                    <div className="bg-white shadow-lg">
                        <nav className="px-2 pt-2 pb-4 space-y-1">
                            {navigation.map((item) => {
                                const Icon = item.icon
                                const isActive = location.pathname === item.href
                                return (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className={`flex items-center px-3 py-2 rounded-lg ${isActive
                                                ? 'bg-green-50 text-green-700'
                                                : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                    >
                                        <Icon className="h-5 w-5 mr-3" />
                                        {item.name}
                                    </a>
                                )
                            })}
                        </nav>
                    </div>
                )}
            </div>

            {/* Десктопная навигация */}
            <div className="hidden lg:flex">
                {/* Сайдбар */}
                <div className="w-64 min-h-screen bg-white shadow">
                    <div className="p-6">
                        <h1 className="text-xl font-bold text-gray-800">HarvestHub Admin</h1>
                        <p className="text-sm text-gray-600 mt-1">Панель управления</p>
                    </div>

                    <nav className="px-4 space-y-1">
                        {navigation.map((item) => {
                            const Icon = item.icon
                            const isActive = location.pathname === item.href
                            return (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center px-3 py-3 rounded-lg ${isActive
                                            ? 'bg-green-50 text-green-700'
                                            : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    <Icon className="h-5 w-5 mr-3" />
                                    {item.name}
                                </a>
                            )
                        })}
                    </nav>

                    <div className="absolute bottom-0 w-64 p-4 border-t">
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                <span className="font-semibold">
                                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                                </span>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium">
                                    {user?.firstName} {user?.lastName}
                                </p>
                                <p className="text-xs text-gray-500">{user?.role}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Основной контент */}
                <div className="flex-1">
                    <div className="p-8">
                        <Outlet />
                    </div>
                </div>
            </div>

            {/* Контент для мобильных */}
            <div className="lg:hidden p-4">
                <Outlet />
            </div>
        </div>
    )
}