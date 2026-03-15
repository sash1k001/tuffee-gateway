export class ReconcileItemDto {
    ingredientId: number;
    actualStock: number;
}

export class ReconcileInventoryDto {
    items: ReconcileItemDto[];
}