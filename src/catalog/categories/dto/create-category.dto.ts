export class CreateCategoryDto {
    name: string;
    description?: string;
    imageUrl?: string;
    sortOrder?: number;
    isActive?: boolean;
}