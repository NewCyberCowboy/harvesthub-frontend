import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, User, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/auth.store"; // ← ИЗМЕНИЛ НА useAuthStore
import { APP_NAME } from "@/constants";
import { CartButton } from "@/components/cart/CartButton";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    // ИЗМЕНИЛ: useAuthStore вместо useAuth
    const { user, isAuthenticated, logout } = useAuthStore();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
            setSearchQuery("");
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Логотип и навигация */}
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-600" />
                            <span className="text-xl font-bold text-gray-900">{APP_NAME}</span>
                        </Link>

                        <nav className="hidden md:flex items-center gap-6">
                            <Link to="/" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                Главная
                            </Link>
                            <Link to="/products" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                Продукты
                            </Link>
                            <Link to="/farmers" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                Фермеры
                            </Link>
                            <Link to="/about" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                О нас
                            </Link>
                        </nav>
                    </div>

                    {/* Поиск и действия */}
                    <div className="flex items-center gap-4">
                        {/* Поиск */}
                        <form onSubmit={handleSearch} className="hidden md:block">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="search"
                                    placeholder="Поиск продуктов..."
                                    className="pl-10 pr-4 py-2 w-64 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </form>

                        {/* Корзина */}
                        <CartButton />

                        {/* Аккаунт */}
                        {isAuthenticated ? (
                            <div className="hidden md:flex items-center gap-4">
                                <Link to="/dashboard">
                                    <Button variant="ghost" size="sm" className="gap-2">
                                        <User className="h-4 w-4" />
                                        {user?.email?.split('@')[0] || "Аккаунт"}
                                    </Button>
                                </Link>
                                <Button variant="outline" size="sm" onClick={handleLogout}>
                                    Выйти
                                </Button>
                            </div>
                        ) : (
                            <div className="hidden md:flex items-center gap-4">
                                <Link to="/login">
                                    <Button variant="ghost" size="sm">
                                        Войти
                                    </Button>
                                </Link>
                                <Link to="/register">
                                    <Button size="sm">Регистрация</Button>
                                </Link>
                            </div>
                        )}

                        {/* Мобильное меню */}
                        <button
                            className="md:hidden p-2"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Мобильное меню */}
                {isMenuOpen && (
                    <div className="md:hidden border-t py-4">
                        <nav className="flex flex-col gap-4">
                            <Link to="/" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                Главная
                            </Link>
                            <Link to="/products" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                Продукты
                            </Link>
                            <Link to="/farmers" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                Фермеры
                            </Link>
                            <Link to="/about" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                О нас
                            </Link>

                            {isAuthenticated ? (
                                <>
                                    <Link to="/dashboard" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                        Личный кабинет
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="text-sm font-medium text-gray-700 hover:text-gray-900 text-left"
                                    >
                                        Выйти
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                        Войти
                                    </Link>
                                    <Link to="/register" className="text-sm font-medium text-gray-700 hover:text-gray-900">
                                        Регистрация
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}