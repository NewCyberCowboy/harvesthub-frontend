import { useState, useEffect } from 'react'
import { useRequireAdmin } from '@/hooks/useRequireAdmin'
import { useAdminStore } from '@/store/adminStore'
import { UserDto, UserRole } from '@/types/backend'
import { Search, User, Mail, Phone, Shield, CheckCircle, XCircle, Filter, Eye, Edit2, Trash2, RefreshCw } from 'lucide-react'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import ConfirmDialog from '@/components/ui/ConfirmDialog'

export default function UsersManagement() {
    useRequireAdmin()

    const {
        users,
        userStats,
        isLoading,
        error,
        fetchUsers,
        fetchUserStats,
        updateUserRole,

        deleteUser,
        searchUsers
    } = useAdminStore()

    const [searchTerm, setSearchTerm] = useState('')
    const [roleFilter, setRoleFilter] = useState<string>('all')
    const [selectedUser, setSelectedUser] = useState<UserDto | null>(null)
    const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
   
    const [roleUpdate, setRoleUpdate] = useState<{ id: number, role: string } | null>(null)

    useEffect(() => {
        fetchUsers()
        fetchUserStats()
    }, [fetchUsers, fetchUserStats])

    // Фильтрация пользователей
    const filteredUsers = users.filter(user => {
        const matchesSearch = searchTerm === '' ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (user.firstName && user.firstName.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (user.lastName && user.lastName.toLowerCase().includes(searchTerm.toLowerCase()))

        const matchesRole = roleFilter === 'all' || user.role === roleFilter

        return matchesSearch && matchesRole
    })

    const handleSearch = async () => {
        if (searchTerm.trim()) {
            await searchUsers(searchTerm.trim())
        } else {
            await fetchUsers()
        }
    }

    const handleUpdateRole = async (id: number, role: string) => {
        try {
            await updateUserRole(id, { role })
            setRoleUpdate(null)
        } catch (error) {
            console.error('Failed to update user role:', error)
        }
    }



    const handleDeleteUser = async (id: number) => {
        try {
            await deleteUser(id)
            setDeleteConfirm(null)
        } catch (error) {
            console.error('Failed to delete user:', error)
        }
    }

    const formatDate = (dateString: string) => {
        return format(new Date(dateString), 'dd.MM.yyyy HH:mm', { locale: ru })
    }

    const getRoleColor = (role: string) => {
        switch (role) {
            case UserRole.Admin:
                return 'bg-red-100 text-red-800'
            case UserRole.Farmer:
                return 'bg-green-100 text-green-800'
            case UserRole.Customer:
                return 'bg-blue-100 text-blue-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    const getRoleIcon = (role: string) => {
        switch (role) {
            case UserRole.Admin:
                return <Shield className="h-4 w-4 text-red-600" />
            case UserRole.Farmer:
                return <User className="h-4 w-4 text-green-600" />
            case UserRole.Customer:
                return <User className="h-4 w-4 text-blue-600" />
            default:
                return <User className="h-4 w-4 text-gray-600" />
        }
    }

    const getStatusBadge = (isActive: boolean) => {
        return isActive ? (
            <span className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                <CheckCircle className="h-3 w-3" />
                Активен
            </span>
        ) : (
            <span className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">
                <XCircle className="h-3 w-3" />
                Неактивен
            </span>
        )
    }

    if (isLoading && users.length === 0) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Загрузка пользователей...</p>
                </div>
            </div>
        )
    }

    return (
        <div>
            {/* Заголовок и статистика */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Управление пользователями</h1>
                    <p className="text-gray-600">
                        {userStats ? `${userStats.totalUsers} пользователей в системе` : 'Загрузка статистики...'}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => fetchUsers()}
                        className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50"
                    >
                        <RefreshCw className="h-4 w-4" />
                        Обновить
                    </button>
                </div>
            </div>

            {/* Сообщение об ошибке */}
            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                </div>
            )}

            {/* Фильтры и поиск */}
            <div className="bg-white border rounded-xl p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Поиск */}
                    <div className="md:col-span-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Поиск по email, имени или фамилии..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <button
                                onClick={handleSearch}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded"
                            >
                                <Search className="h-4 w-4 text-gray-500" />
                            </button>
                        </div>
                    </div>

                    {/* Фильтр по роли */}
                    <div>
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <select
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            >
                                <option value="all">Все роли</option>
                                <option value={UserRole.Admin}>Администраторы</option>
                                <option value={UserRole.Farmer}>Фермеры</option>
                                <option value={UserRole.Customer}>Покупатели</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Таблица пользователей */}
            <div className="bg-white border rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left p-4 font-medium text-gray-700">Пользователь</th>
                                <th className="text-left p-4 font-medium text-gray-700">Роль</th>
                                <th className="text-left p-4 font-medium text-gray-700">Статус</th>
                                <th className="text-left p-4 font-medium text-gray-700">Активность</th>
                                <th className="text-left p-4 font-medium text-gray-700">Дата регистрации</th>
                                <th className="text-left p-4 font-medium text-gray-700">Действия</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-500">
                                        <div className="text-4xl mb-2">👤</div>
                                        <p>Пользователей не найдено</p>
                                        {searchTerm || roleFilter !== 'all' ? (
                                            <button
                                                onClick={() => {
                                                    setSearchTerm('')
                                                    setRoleFilter('all')
                                                    fetchUsers()
                                                }}
                                                className="mt-4 text-green-600 hover:text-green-700"
                                            >
                                                Сбросить фильтры
                                            </button>
                                        ) : null}
                                    </td>
                                </tr>
                            ) : (
                                filteredUsers.map(user => (
                                    <tr key={user.userId} className="hover:bg-gray-50">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                                    <User className="h-5 w-5 text-gray-500" />
                                                </div>
                                                <div>
                                                    <div className="font-medium">
                                                        {user.firstName} {user.lastName}
                                                    </div>
                                                    <div className="text-sm text-gray-600">
                                                        {user.email}
                                                    </div>
                                                    {user.phone && (
                                                        <div className="text-sm text-gray-600 flex items-center gap-1">
                                                            <Phone className="h-3 w-3" />
                                                            {user.phone}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                {getRoleIcon(user.role)}
                                                <span className={`px-2 py-1 rounded-full text-xs ${getRoleColor(user.role)}`}>
                                                    {user.role === UserRole.Admin && 'Администратор'}
                                                    {user.role === UserRole.Farmer && 'Фермер'}
                                                    {user.role === UserRole.Customer && 'Покупатель'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            {getStatusBadge(user.isActive)}
                                        </td>
                                        <td className="p-4">
                                            <div className="space-y-1">
                                                <div className="text-sm">
                                                    Заказов: <span className="font-semibold">{user.orderCount}</span>
                                                </div>
                                                {user.role === UserRole.Farmer && (
                                                    <div className="text-sm">
                                                        Продуктов: <span className="font-semibold">{user.productCount}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-sm text-gray-600">
                                                {formatDate(user.createdAt)}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => setSelectedUser(user)}
                                                    className="p-2 hover:bg-gray-100 rounded transition-colors"
                                                    title="Просмотреть"
                                                >
                                                    <Eye className="h-4 w-4 text-gray-600" />
                                                </button>
                                                <button
                                                    onClick={() => setRoleUpdate({ id: user.userId, role: user.role })}
                                                    className="p-2 hover:bg-blue-50 rounded transition-colors"
                                                    title="Изменить роль"
                                                >
                                                    <Edit2 className="h-4 w-4 text-blue-600" />
                                                </button>
                                                <button
                                                    onClick={() => setDeleteConfirm(user.userId)}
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
            </div>

            {/* Диалог изменения роли */}
            {roleUpdate && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl w-full max-w-md">
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Изменить роль пользователя</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Выберите новую роль
                                    </label>
                                    <select
                                        value={roleUpdate.role}
                                        onChange={(e) => setRoleUpdate({ ...roleUpdate, role: e.target.value })}
                                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    >
                                        <option value={UserRole.Customer}>Покупатель</option>
                                        <option value={UserRole.Farmer}>Фермер</option>
                                        <option value={UserRole.Admin}>Администратор</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
                                <button
                                    onClick={() => setRoleUpdate(null)}
                                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                                >
                                    Отмена
                                </button>
                                <button
                                    onClick={() => handleUpdateRole(roleUpdate.id, roleUpdate.role)}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                >
                                    Сохранить
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Диалог подтверждения удаления */}
            {deleteConfirm && (
                <ConfirmDialog
                    title="Удалить пользователя?"
                    message="Вы уверены, что хотите удалить этого пользователя? Это действие нельзя отменить."
                    confirmText="Удалить"
                    cancelText="Отмена"
                    onConfirm={() => handleDeleteUser(deleteConfirm)}
                    onCancel={() => setDeleteConfirm(null)}
                    variant="danger"
                />
            )}

            {/* Детали пользователя */}
            {selectedUser && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold">Детали пользователя</h2>
                                <button
                                    onClick={() => setSelectedUser(null)}
                                    className="p-2 hover:bg-gray-100 rounded"
                                >
                                    ✕
                                </button>
                            </div>

                            <div className="space-y-6">
                                {/* Аватар и основная информация */}
                                <div className="flex items-center gap-4">
                                    <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
                                        <User className="h-10 w-10 text-gray-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">
                                            {selectedUser.firstName} {selectedUser.lastName}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-2">
                                            {getRoleIcon(selectedUser.role)}
                                            <span className={`px-2 py-1 rounded-full text-sm ${getRoleColor(selectedUser.role)}`}>
                                                {selectedUser.role === UserRole.Admin && 'Администратор'}
                                                {selectedUser.role === UserRole.Farmer && 'Фермер'}
                                                {selectedUser.role === UserRole.Customer && 'Покупатель'}
                                            </span>
                                            {getStatusBadge(selectedUser.isActive)}
                                        </div>
                                    </div>
                                </div>

                                {/* Контактная информация */}
                                <div>
                                    <h4 className="text-lg font-semibold mb-3">Контактная информация</h4>
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Email</label>
                                            <div className="mt-1 p-2 bg-gray-50 rounded-lg">
                                                <div className="flex items-center gap-2">
                                                    <Mail className="h-4 w-4 text-gray-500" />
                                                    {selectedUser.email}
                                                </div>
                                            </div>
                                        </div>
                                        {selectedUser.phone && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Телефон</label>
                                                <div className="mt-1 p-2 bg-gray-50 rounded-lg">
                                                    <div className="flex items-center gap-2">
                                                        <Phone className="h-4 w-4 text-gray-500" />
                                                        {selectedUser.phone}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Статистика */}
                                <div>
                                    <h4 className="text-lg font-semibold mb-3">Статистика</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-3 bg-blue-50 rounded-lg">
                                            <div className="text-sm text-blue-700">Всего заказов</div>
                                            <div className="text-2xl font-bold text-blue-800">{selectedUser.orderCount}</div>
                                        </div>
                                        {selectedUser.role === UserRole.Farmer && (
                                            <div className="p-3 bg-green-50 rounded-lg">
                                                <div className="text-sm text-green-700">Продуктов</div>
                                                <div className="text-2xl font-bold text-green-800">{selectedUser.productCount}</div>
                                            </div>
                                        )}
                                        <div className="p-3 bg-gray-50 rounded-lg">
                                            <div className="text-sm text-gray-700">Дата регистрации</div>
                                            <div className="font-medium">{formatDate(selectedUser.createdAt)}</div>
                                        </div>
                                        <div className="p-3 bg-gray-50 rounded-lg">
                                            <div className="text-sm text-gray-700">Последнее обновление</div>
                                            <div className="font-medium">{formatDate(selectedUser.updatedAt)}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
                                <button
                                    onClick={() => setSelectedUser(null)}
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