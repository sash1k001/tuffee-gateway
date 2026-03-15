enum Unit {
    'G',
    'ML',
    'PCS',
}

export class CreateIngredientDto {
    name: string;
    unit: Unit;
    minStock?: number;
}