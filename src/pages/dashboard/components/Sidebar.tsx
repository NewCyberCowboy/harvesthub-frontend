import { NavLink } from 'react-router-dom'
import {
    User,
    Package,
    MapPin,
    Heart,
    LogOut,
    Home
} from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'

export function DashboardSidebar() {
    const { user, logout } = useAuthStore()

    const menuItems = [
        { path: '/dashboard', icon: Home, label: 'Главная' },
        { path: '/dashboard/orders', icon: Package, label: 'Мои заказы' },
        { path: '/dashboard/profile', icon: User, label: 'Профиль' },
        { path: '/dashboard/addresses', icon: MapPin, label: 'Адреса' },
        { path: '/dashboard/favorites', icon: Heart, label: 'Избранное' },
    ]

    return (
        <div className="w-full md:w-64 bg-white border-r">
            {/* Профиль пользователя */}
            <div className="p-6 border-b">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
                        {user?.avatarUrl ? (
                            <img
                                src={user.avatarUrl}
                                alt={user.firstName}
                                className="w-12 h-12 rounded-full"
                            />
                        ) : (
                            <User className="h-6 w-6 text-gray-600" />
                        )}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">
                            {user?.firstName} {user?.lastName}
                        </h3>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>
                </div>
            </div>

            {/* Меню */}
            <nav className="p-4">
                <ul className="space-y-1">
                    {menuItems.map((item) => {
                        const Icon = item.icon
                        return (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                    ${isActive
                                            ? 'bg-green-50 text-green-700'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }
                  `}
                                >
                                    <Icon className="h-5 w-5" />
                                    <span>{item.label}</span>
                                </NavLink>
                            </li>
                        )
                    })}
                </ul>
            </nav>

            {/* Выход */}
            <div className="p-4 border-t">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                    <LogOut className="h-5 w-5" />
                    <span>Выйти</span>
                </button>
            </div>
        </div>
    )
}