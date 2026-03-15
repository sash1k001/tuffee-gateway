import { Controller, Get, Post, Body, Param, Inject, ParseIntPipe, UseGuards } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom, timeout } from 'rxjs';
import { JwtAuthGuard } from "../../guards/jwt-auth.guard.js";
import { RolesGuard } from "../../guards/roles.guard.js";
import { Roles } from "../../decorators/roles.decorator.js";
import { AddRecipeItemDto } from "./dto/add-recipe-item.dto.js";

@Controller('recipes')
export class RecipesController {
    constructor(@Inject('INVENTORY_CLIENT') private readonly inventoryClient: ClientProxy) {}

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Get(':productId')
    @Roles('ADMIN')
    getRecipe(@Param('productId', ParseIntPipe) productId: number) {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'recipes.get' }, productId).pipe(timeout(5000)),
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Post()
    @Roles('ADMIN')
    addRecipeItem(@Body() addRecipeItemDto: AddRecipeItemDto) {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'recipes.add' }, addRecipeItemDto).pipe(timeout(5000)),
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Post(':productId/sell')
    @Roles('ADMIN', 'STAFF')
    sellProduct(
        @Param('productId', ParseIntPipe) productId: number,
        @Body() body: { quantity?: number; orderId?: string },
    ) {
        const payload = {
            productId,
            quantity: body.quantity,
            orderId: body.orderId,
        };

        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'recipes.sell' }, payload).pipe(timeout(5000)),
        );
    }
}