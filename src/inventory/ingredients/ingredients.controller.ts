import { Controller, Get, Post, Body, Param, Patch, Delete, Inject, Query, ParseIntPipe, UseGuards } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom, timeout } from 'rxjs';
import { JwtAuthGuard } from "../../guards/jwt-auth.guard.js";
import { RolesGuard } from "../../guards/roles.guard.js";
import { Roles } from "../../decorators/roles.decorator.js";
import { CreateIngredientDto } from "./dto/create-ingredient.dto.js";
import { UpdateIngredientDto } from "./dto/update-ingredient.dto.js";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Controller('ingredients')
export class IngredientsController {
    constructor(@Inject('INVENTORY_CLIENT') private readonly inventoryClient: ClientProxy) {}

    @Post()
    create(@Body() createIngredientDto: CreateIngredientDto) {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'ingredients.create' }, createIngredientDto).pipe(timeout(5000)),
        );
    }

    @Get()
    findAll(@Query('includeArchived') includeArchived?: string) {
        const isArchived = includeArchived === 'true';
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'ingredients.find_all' }, { includeArchived: isArchived }).pipe(timeout(5000)),
        );
    }

    @Get('low-stock')
    getLowStock() {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'ingredients.get_low_stock' }, {}).pipe(timeout(5000)),
        );
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'ingredients.find_one' }, id).pipe(timeout(5000)),
        );
    }
    
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() updateIngredientDto: UpdateIngredientDto) {
        return firstValueFrom(
            this.inventoryClient.send(
            { cmd: 'ingredients.update' },
            { id: id, data: updateIngredientDto },
        ).pipe(timeout(5000)),
        );
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'ingredients.remove' }, id).pipe(timeout(5000)),
        );
    }

    @Get('restore/:id')
    restore(@Param('id', ParseIntPipe) id: number) {
        return firstValueFrom(
            this.inventoryClient.send({ cmd: 'ingredients.restore' }, id).pipe(timeout(5000)),
        );
    }
}