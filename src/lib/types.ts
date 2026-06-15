export interface Product {
    id: string;
    name: string;
    category: string;
    categoryId?: string;
    price: number;
    image: string;
    rating: number;
    reviews: number;
    inStock: boolean;
    stock?: number;
    badge?: string;
}

export interface Service {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string;
}

// Mock data arrays removed in favor of Database integration
// Interfaces kept for type compatibility

