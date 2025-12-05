export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">О компании HarvestHub</h1>

            <div className="prose max-w-none">
                <p className="text-lg text-gray-700 mb-6">
                    HarvestHub — это онлайн-платформа, соединяющая потребителей с местными фермерами.
                    Мы верим в важность свежих, органических продуктов и поддержку местного сельского хозяйства.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div>
                        <h2 className="text-2xl font-semibold mb-4">Наша миссия</h2>
                        <p className="text-gray-600">
                            Сделать свежие фермерские продукты доступными каждому, поддержать местных производителей
                            и способствовать развитию устойчивого сельского хозяйства.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold mb-4">Наши ценности</h2>
                        <ul className="list-disc pl-5 text-gray-600 space-y-2">
                            <li>Качество и свежесть продуктов</li>
                            <li>Поддержка местных фермеров</li>
                            <li>Экологичная упаковка</li>
                            <li>Прозрачность цепочки поставок</li>
                        </ul>
                    </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                    <h2 className="text-2xl font-semibold mb-4">Как это работает?</h2>
                    <div className="grid sm:grid-cols-3 gap-6">
                        <div>
                            <div className="text-2xl mb-2">1</div>
                            <h3 className="font-semibold mb-2">Выбирайте продукты</h3>
                            <p className="text-gray-600">Просматривайте свежие продукты от проверенных фермеров</p>
                        </div>
                        <div>
                            <div className="text-2xl mb-2">2</div>
                            <h3 className="font-semibold mb-2">Оформляйте заказ</h3>
                            <p className="text-gray-600">Добавляйте товары в корзину и оформляйте заказ онлайн</p>
                        </div>
                        <div>
                            <div className="text-2xl mb-2">3</div>
                            <h3 className="font-semibold mb-2">Получайте доставку</h3>
                            <p className="text-gray-600">Получайте свежие продукты прямо к вашей двери</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}