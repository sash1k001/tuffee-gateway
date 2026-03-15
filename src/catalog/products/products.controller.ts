import { Controller, Inject, Get, Param, Post, Body, Patch, Delete, ParseIntPipe, UseGuards, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout } from 'rxjs';
import { JwtAuthGuard } from "../../guards/jwt-auth.guard.js";
import { RolesGuard } from "../../guards/roles.guard.js";
import { Roles } from "../../decorators/roles.decorator.js";
import { CreateProductDto } from './dto/create-product.dto.js';
import { ProductStatus } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Controller('products')
export class ProductsController {
    constructor(@Inject('CATALOG_CLIENT') private readonly catalog: ClientProxy) {}

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Get()
    @Roles('ADMIN', 'STAFF')
    async findAll(
        @Query('categoryId') categoryId?: string,
        @Query('status') status?: ProductStatus,
        @Query('minPrice') minPrice?: number,
        @Query('maxPrice') maxPrice?: number
    ) {
        return firstValueFrom(
            this.catalog.send({ cmd: 'products.find_all' }, { categoryId, status, minPrice, maxPrice }).pipe(timeout(5000)),
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Get(':id')
    @Roles('ADMIN', 'STAFF')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return firstValueFrom(
            this.catalog.send({ cmd: 'products.find_one' }, id),
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Post()
    @Roles('ADMIN')
    async create(@Body() dto: CreateProductDto) {
        return firstValueFrom(
            this.catalog.send({ cmd: 'products.create' }, dto).pipe(timeout(5000)),
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Patch(':id')
    @Roles('ADMIN')
    async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
        return firstValueFrom(
            this.catalog.send({ cmd: 'products.update' }, { id, dto }).pipe(timeout(5000)),
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Delete(':id')
    @Roles('ADMIN')
    async remove(@Param('id', ParseIntPipe) id: number) {
        return firstValueFrom(
            this.catalog.send({ cmd: 'products.remove' }, id).pipe(timeout(5000)),
        );
    }
}