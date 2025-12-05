import { useState } from 'react'
import { DashboardSidebar } from './components/Sidebar'
import { useAuthStore } from '@/store/auth.store'
import { User, Mail, Phone, Save } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button' // Импортируем ButtonLink

export default function ProfilePage() {
    const { user, updateProfile } = useAuthStore()
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        phone: user?.phone || '',
        email: user?.email || '',
    })

    if (!user) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="text-2xl font-bold mb-4">Войдите в аккаунт</h1>
                <ButtonLink href="/login"> {/* Используем ButtonLink */}
                    Войти
                </ButtonLink>
            </div>
        )
    }

    const handleSave = () => {
        updateProfile({
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
        })
        setIsEditing(false)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex flex-col md:flex-row">
                <DashboardSidebar />

                <div className="flex-1 p-4 md:p-8">
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">Профиль</h1>
                            <p className="text-gray-600 mt-2">
                                Управление личной информацией
                            </p>
                        </div>

                        <div className="bg-white border rounded-xl p-6">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
                                        {user.avatarUrl ? (
                                            <img
                                                src={user.avatarUrl}
                                                alt={user.firstName}
                                                className="w-20 h-20 rounded-full"
                                            />
                                        ) : (
                                            <User className="h-10 w-10 text-gray-600" />
                                        )}
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold">
                                            {user.firstName} {user.lastName}
                                        </h2>
                                        <p className="text-gray-600">Пользователь HarvestHub</p>
                                    </div>
                                </div>

                                {!isEditing ? (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                                    >
                                        Редактировать профиль
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleSave}
                                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                                    >
                                        <Save className="h-4 w-4" />
                                        Сохранить изменения
                                    </button>
                                )}
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Имя
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={formData.firstName}
                                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                                            />
                                        ) : (
                                            <div className="p-2 bg-gray-50 rounded-lg">
                                                {user.firstName}
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Фамилия
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={formData.lastName}
                                                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                                            />
                                        ) : (
                                            <div className="p-2 bg-gray-50 rounded-lg">
                                                {user.lastName}
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <div className="flex items-center gap-2">
                                                <Mail className="h-4 w-4" />
                                                Email
                                            </div>
                                        </label>
                                        <div className="p-2 bg-gray-50 rounded-lg">
                                            {user.email}
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Email нельзя изменить
                                        </p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <div className="flex items-center gap-2">
                                                <Phone className="h-4 w-4" />
                                                Телефон
                                            </div>
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                                                placeholder="+7 (900) 123-45-67"
                                            />
                                        ) : (
                                            <div className="p-2 bg-gray-50 rounded-lg">
                                                {user.phone || 'Не указан'}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Дата регистрации */}
                                <div className="pt-6 border-t">
                                    <h3 className="font-medium text-gray-900 mb-4">Информация об аккаунте</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-gray-600">Дата регистрации</p>
                                            <p className="font-medium">
                                                {new Date(user.createdAt).toLocaleDateString('ru-RU')}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-gray-600">Последнее обновление</p>
                                            <p className="font-medium">
                                                {new Date(user.updatedAt).toLocaleDateString('ru-RU')}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}