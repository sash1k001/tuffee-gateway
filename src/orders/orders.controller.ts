import { Controller, Post, Get, Patch, Body, Param, Inject, UseGuards, Req, HttpException, HttpStatus, ParseIntPipe } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom, timeout } from "rxjs";
import { CreateOrderDto } from "./dto/create-order.dto.js";
import { JwtAuthGuard } from "../guards/jwt-auth.guard.js";
import { RolesGuard } from "../guards/roles.guard.js";
import { Roles } from "../decorators/roles.decorator.js";

@Controller('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'STAFF')
export class OrdersController {
    constructor(
        @Inject('ORDERS_CLIENT') private readonly ordersClient: ClientProxy,
    ) {}

    @Post()
    async createOrder(@Body() dto: CreateOrderDto, @Req() req: any) {
        try {
            const cashierId = req.user.id;
            const payload = { ...dto, cashierId };

            return await firstValueFrom(
                this.ordersClient.send({ cmd: 'orders.create' }, payload),
            );
        } catch (error) {
            throw new HttpException(
                error.message || 'ошибка создания заказа',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR,
            );
        }
    }

    @Patch(':id/pay')
    async payOrder(@Param('id', ParseIntPipe) id: number) {
        try {
            return await firstValueFrom(
                this.ordersClient.send({ cmd: 'orders.pay' }, { orderId: id }),
            );
        } catch(error) {
            throw new HttpException(error.message, error.status || 500);
        }
    }

    @Patch(':id/cancel')
    async cancelOrder(@Param('id', ParseIntPipe) id: number) {
        try {
            return await firstValueFrom(
                this.ordersClient.send({ cmd: 'orders.cancel' }, { orderId: id }),
            );
        } catch (error) {
            throw new HttpException(error.message, error.status || 500);
        }
    }

    @Patch(':id/complete')
    async completeOrder(@Param('id', ParseIntPipe) id: number) {
        try {
            return await firstValueFrom(
                this.ordersClient.send({ cmd: 'orders.complete' }, { orderId: id }),
            );
        } catch (error) {
            throw new HttpException(error.message, error.status || 500);
        }
    }

    @Get(':id')
    async findOrderById(@Param('id', ParseIntPipe) id: number) {
        try {
            return await firstValueFrom(
                this.ordersClient.send({ cmd: 'orders.find' }, { orderId: id }).pipe(timeout(5000)),
            );
        } catch (error) {
            throw new HttpException(
                error.message || 'ошибка при получении заказа',
                error.status || HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }
}