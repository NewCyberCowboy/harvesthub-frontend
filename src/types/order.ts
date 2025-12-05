// src/types/order.ts - СОЗДАЕМ ФАЙЛ
export interface Address {
    id: string;
    street: string;
    apartment?: string;
    entrance?: string;
    floor?: string;
    intercom?: string;
    city: string;
    postalCode: string;
    isDefault: boolean;
}

export interface ContactFormData {
    customerName: string;
    customerPhone: string;
    customerEmail: string;
}

export interface ShippingAddress {
    street: string;
    apartment?: string;
    city: string;
    postalCode: string;
}

export interface OrderItem {
    productId: string;
    productName: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    totalPrice: number;
}