import { Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { ShiftsController } from "./shifts/shifts.controller.js";
import { OrdersController } from "./orders.controller.js";

@Module({
    imports: [
        ClientsModule.register([
            {
                name: 'ORDERS_CLIENT',
                transport: Transport.TCP,
                options: {
                    host: '0.0.0.0',
                    port: 3003,
                },
            },
        ]),
    ],
    controllers: [OrdersController, ShiftsController]
})
export class OrdersClientModule {}