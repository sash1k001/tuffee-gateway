import { Controller, Post, Body, Get, Param, Inject, ParseIntPipe, UseGuards } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom, timeout } from 'rxjs';
import { JwtAuthGuard } from "../guards/jwt-auth.guard.js";
import { RolesGuard } from "../guards/roles.guard.js";
import { Roles } from "../decorators/roles.decorator.js";
import { CreateMovementDto } from "./dto/create-movement.dto.js";
import { ReconcileInventoryDto } from "./dto/reconcile-inventory.dto.js";

@Controller('inventory')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class InventoryController {
    constructor(@Inject('INVENTORY_CLIENT') private readonly inventoryClient: ClientProxy) {}
    
    @Get('ingredients/:ingredientId/movements')
    getHistory(@Param('ingredientId', ParseIntPipe) ingredientId: number) {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'inventory.get_history' }, ingredientId).pipe(timeout(5000)),
        )
    }

    @Post('movements')
    registerMovement(@Body() createMovementDto: CreateMovementDto) {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'inventory.register_movement' }, createMovementDto).pipe(timeout(5000)),
        );
    }

    @Post('reconcile')
    async reconcileInventory(@Body() dto: ReconcileInventoryDto) {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'inventory.reconcile'}, dto).pipe(timeout(5000)),
        );
    }
}