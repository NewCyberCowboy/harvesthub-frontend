import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { ArrowRight, Leaf, Truck, Shield } from 'lucide-react'
import { PRODUCT_CATEGORIES } from '../constants'

interface Category {
    id: string
    name: string
    icon: string
}

export default function HomePage() {
    return (
        <div>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 to-green-50">
                <div className="container mx-auto px-4 py-20">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-5xl font-bold text-gray-900 mb-6">
                                Свежие продукты <br />
                                <span className="text-primary-600">прямо с фермы</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-8">
                                Заказывайте свежие овощи, фрукты и молочные продукты напрямую от местных фермеров.
                                Доставка в день заказа.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button size="lg">
                                    <Link to="/products" className="flex items-center">
                                        За покупками <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                </Button>
                                <Button variant="outline" size="lg">
                                    Узнать больше
                                </Button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-tr from-primary-400 to-green-400 flex items-center justify-center">
                                <div className="text-white text-center">
                                    <div className="text-6xl mb-4">🌿</div>
                                    <p className="text-xl font-semibold">Свежие продукты</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card className="text-center p-8">
                            <div className="inline-flex p-3 rounded-full bg-primary-100 text-primary-600 mb-4">
                                <Leaf className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">100% Органик</h3>
                            <p className="text-gray-600">
                                Все продукты выращиваются без пестицидов и химических удобрений
                            </p>
                        </Card>

                        <Card className="text-center p-8">
                            <div className="inline-flex p-3 rounded-full bg-primary-100 text-primary-600 mb-4">
                                <Truck className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">Быстрая доставка</h3>
                            <p className="text-gray-600">
                                Доставляем в день заказа в удобное для вас время
                            </p>
                        </Card>

                        <Card className="text-center p-8">
                            <div className="inline-flex p-3 rounded-full bg-primary-100 text-primary-600 mb-4">
                                <Shield className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">Гарантия качества</h3>
                            <p className="text-gray-600">
                                Все продукты проходят строгий контроль качества
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Популярные категории</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {PRODUCT_CATEGORIES.map((category: Category) => (
                            <Link
                                key={category.id}
                                to={`/products?category=${category.id}`}
                                className="group"
                            >
                                <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                                    <div className="text-3xl mb-3">{category.icon}</div>
                                    <h3 className="font-medium group-hover:text-primary-600">
                                        {category.name}
                                    </h3>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}