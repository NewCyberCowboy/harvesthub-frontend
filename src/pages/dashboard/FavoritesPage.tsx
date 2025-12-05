import { DashboardSidebar } from './components/Sidebar'
import { useAuthStore } from '@/store/auth.store'
import { Heart, ShoppingCart } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button' // Импортируем ButtonLink

export default function FavoritesPage() {
    const { user } = useAuthStore()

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

    // Моковые избранные товары
    const favoriteProducts: Array<unknown> = []

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex flex-col md:flex-row">
                <DashboardSidebar />

                <div className="flex-1 p-4 md:p-8">
                    <div className="max-w-6xl mx-auto">
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">Избранное</h1>
                            <p className="text-gray-600 mt-2">
                                Товары, которые вы добавили в избранное
                            </p>
                        </div>

                        {favoriteProducts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* Здесь будут карточки товаров */}
                            </div>
                        ) : (
                            <div className="bg-white border rounded-xl p-12 text-center">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-pink-50 to-red-50 flex items-center justify-center">
                                    <Heart className="h-10 w-10 text-pink-500" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Избранное пусто</h3>
                                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                    Добавляйте товары в избранное, нажав на сердечко на карточке товара.
                                    Здесь вы сможете быстро найти их позже.
                                </p>
                                <ButtonLink href="/products" className="flex items-center gap-2 mx-auto">
                                    <ShoppingCart className="h-4 w-4" />
                                    Перейти в каталог
                                </ButtonLink>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}