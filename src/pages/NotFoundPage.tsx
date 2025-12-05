import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center max-w-md mx-auto p-8">
        <div className="text-6xl font-bold text-gray-300 mb-4">404</div>
        <h1 className="text-3xl font-bold mb-4">Страница не найдена</h1>
        <p className="text-gray-600 mb-8">
          К сожалению, запрашиваемая страница не существует или была перемещена.
        </p>
        <div className="space-y-4">
          <Link 
            to="/" 
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 font-medium transition-colors"
          >
            Вернуться на главную
          </Link>
          <div className="pt-4">
            <p className="text-gray-500 text-sm mb-2">Или попробуйте:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Link to="/products" className="text-primary-600 hover:text-primary-700 text-sm">
                Продукты
              </Link>
              <span className="text-gray-300">•</span>
              <Link to="/farmers" className="text-primary-600 hover:text-primary-700 text-sm">
                Фермеры
              </Link>
              <span className="text-gray-300">•</span>
              <Link to="/about" className="text-primary-600 hover:text-primary-700 text-sm">
                О нас
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
