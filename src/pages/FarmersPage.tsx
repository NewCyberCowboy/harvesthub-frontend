export default function FarmersPage() {
    const farmers = [
        {
            id: 1,
            name: "Ферма 'Солнечная'",
            specialty: "Овощи и фрукты",
            location: "Московская область",
            description: "Семейная ферма, выращивающая экологически чистые овощи и фрукты с 2010 года.",
            imageColor: "bg-green-200"
        },
        {
            id: 2,
            name: "Ферма 'Молочная река'",
            specialty: "Молочные продукты",
            location: "Ленинградская область",
            description: "Специализируется на производстве натуральных молочных продуктов от собственных коров.",
            imageColor: "bg-blue-200"
        },
        {
            id: 3,
            name: "Хозяйство 'Здоровье'",
            specialty: "Органические продукты",
            location: "Калужская область",
            description: "Выращивает овощи и зелень по экологическим стандартам без химических удобрений.",
            imageColor: "bg-yellow-200"
        },
        {
            id: 4,
            name: "Ферма 'Ягодный рай'",
            specialty: "Ягоды",
            location: "Тверская область",
            description: "Специализируется на выращивании сезонных ягод: клубники, малины, смородины.",
            imageColor: "bg-red-200"
        }
    ]

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-2">Наши фермеры</h1>
            <p className="text-gray-600 mb-8">
                Знакомьтесь с местными фермерами, которые поставляют свежие продукты в HarvestHub
            </p>

            <div className="grid md:grid-cols-2 gap-6">
                {farmers.map((farmer) => (
                    <div key={farmer.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className={`h-48 ${farmer.imageColor} flex items-center justify-center`}>
                            <div className="text-4xl">
                                {farmer.id === 1 && '🌱'}
                                {farmer.id === 2 && '🥛'}
                                {farmer.id === 3 && '🌿'}
                                {farmer.id === 4 && '🍓'}
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2">{farmer.name}</h3>
                            <div className="flex items-center gap-4 mb-3">
                                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                                    {farmer.specialty}
                                </span>
                                <span className="text-gray-600 text-sm">📍 {farmer.location}</span>
                            </div>
                            <p className="text-gray-700 mb-4">{farmer.description}</p>
                            <button className="text-primary-600 hover:text-primary-700 font-medium">
                                Посмотреть продукты →
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Станьте нашим фермером</h2>
                <p className="text-gray-700 mb-6">
                    Если вы производите качественные фермерские продукты и хотите присоединиться к нашей платформе,
                    мы будем рады сотрудничеству!
                </p>
                <button className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 font-medium">
                    Подать заявку
                </button>
            </div>
        </div>
    )
}