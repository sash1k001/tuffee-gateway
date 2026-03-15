enum MovementType {
    'IN',
    'OUT',
    'ADJUSTMENT',
}

export class CreateMovementDto {
    ingredientId: number;
    type: MovementType;
    delta: number;
    reason?: string;
    refType?: string;
    refId?: string;
}