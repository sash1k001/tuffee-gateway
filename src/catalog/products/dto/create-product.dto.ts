export enum ProductStatus {
    'ACTIVE',
    'INACTIVE',
    'OUT_OF_STOCK'
}

export class CreateProductDto {
    name: string;
    description?: string;
    price: number;
    imageUrl?: string;
    status?: ProductStatus;
    sortOrder?: number;
    categoryId: number;
}