import { Link } from 'react-router-dom'
import { Star, ShoppingCart } from 'lucide-react'
import { Product } from '@/types/product'

interface ProductCardProps {
    product: Product
    onAddToCart?: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (onAddToCart) {
            onAddToCart(product)
        }
    }

    return (
        <Link to={`/products/${product.id}`} className="group">
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
                {/* Product Image */}
                <div className="relative h-48 bg-gradient-to-br from-green-50 to-blue-50 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-4xl">
                            {product.categoryId === 'vegetables' && '🥔'}
                            {product.categoryId === 'fruits' && '🍎'}
                            {product.categoryId === 'dairy' && '🥛'}
                            {product.categoryId === 'eggs' && '🥚'}
                            {!['vegetables', 'fruits', 'dairy', 'eggs'].includes(product.categoryId) && '🌿'}
                        </div>
                    </div>
                    {product.isOrganic && (
                        <div className="absolute top-2 left-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">
                            Органик
                        </div>
                    )}
                    {product.discountPrice && (
                        <div className="absolute top-2 right-2 bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded">
                            -{Math.round((1 - product.discountPrice / product.price) * 100)}%
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 line-clamp-1">
                        {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2 min-h-[40px]">
                        {product.description}
                    </p>

                    <div className="flex items-center mt-2">
                        <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="ml-1 text-sm font-medium">{product.rating}</span>
                            <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                        </div>
                        <span className="mx-2 text-gray-300">•</span>
                        <span className="text-sm text-gray-500">В наличии: {product.stock} {product.unit}</span>
                    </div>

                    {/* Price and Action */}
                    <div className="flex items-center justify-between mt-4">
                        <div>
                            {product.discountPrice ? (
                                <div className="flex items-center gap-2">
                                    <span className="text-xl font-bold text-gray-900">
                                        ₽{product.discountPrice}
                                    </span>
                                    <span className="text-sm text-gray-500 line-through">
                                        ₽{product.price}
                                    </span>
                                </div>
                            ) : (
                                <span className="text-xl font-bold text-gray-900">
                                    ₽{product.price}
                                </span>
                            )}
                            <span className="text-sm text-gray-500 ml-1">/{product.unit}</span>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 transition-colors"
                            title="Добавить в корзину"
                        >
                            <ShoppingCart className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    )
}