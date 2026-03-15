export class OrderItemDto {
    productId: number;
    quantity: number;
}

export class CreateOrderDto {
    paymentType: 'CASH' | 'CARD';
    items: OrderItemDto[];
}