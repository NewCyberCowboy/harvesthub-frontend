// src/types/product.ts
import { ProductDto } from './backend';

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    discountPrice?: number;
    images: string[];
    categoryId: string;
    categoryName: string;
    farmerId: string;
    farmerName: string;
    stock: number;
    unit?: string;
    rating?: number;
    reviewCount?: number;
    isOrganic?: boolean;
    tags?: string[];
    isAvailable: boolean;
    status: string;
    createdAt?: string;
    updatedAt?: string;
}

// Добавляем export для функции
export const mapDtoToProduct = (dto: ProductDto): Product => ({
    id: dto.productId.toString(),
    name: dto.name,
    description: dto.description || '',
    price: dto.basePrice,
    images: [],
    categoryId: dto.categoryId.toString(),
    categoryName: dto.categoryName,
    farmerId: '1',
    farmerName: dto.farmerName,
    stock: dto.currentStock,
    isAvailable: dto.status === 'Available' && dto.currentStock > 0,
    status: dto.status,
    createdAt: dto.createdAt,
    // Опциональные поля - можно не указывать, они undefined по умолчанию
});

// Дополнительная функция для карточки товара
export const mapDtoToProductForCard = (dto: ProductDto): Product => ({
    ...mapDtoToProduct(dto),
    unit: 'шт', // дефолтное значение для карточки
    rating: 0,
    reviewCount: 0,
    isOrganic: false,
    tags: [],
    updatedAt: dto.createdAt,
});