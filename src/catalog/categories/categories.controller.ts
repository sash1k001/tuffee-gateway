import { Controller, Inject, Get, Param, Post, Body, Patch, Delete, ParseIntPipe, UseGuards, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout } from 'rxjs';
import { JwtAuthGuard } from "../../guards/jwt-auth.guard.js";
import { RolesGuard } from "../../guards/roles.guard.js";
import { Roles } from "../../decorators/roles.decorator.js";
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';

@Controller('categories')
export class CategoriesController {
    constructor(@Inject('CATALOG_CLIENT') private readonly catalog: ClientProxy) {}

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Get()
    @Roles('ADMIN', 'STAFF')
    async findAll(
        @Query('onlyActive') onlyActive?: string,
    ) {
        const isActive = onlyActive ? onlyActive === 'true' : false;
        return firstValueFrom(
            this.catalog.send({ cmd: 'categories.find_all' }, isActive).pipe(timeout(5000)),
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Get(':id')
    @Roles('ADMIN', 'STAFF')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return firstValueFrom(
            this.catalog.send({ cmd: 'categories.find_one' }, id).pipe(timeout(5000)),
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Post()
    @Roles('ADMIN')
    async create(@Body() dto: CreateCategoryDto) {
        return firstValueFrom(
            this.catalog.send({ cmd: 'categories.create' }, dto).pipe(timeout(5000)),
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Patch(':id')
    @Roles('ADMIN')
    async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCategoryDto) {
        return firstValueFrom(
            this.catalog.send({ cmd: 'categories.update' }, { id, dto }).pipe(timeout(5000)),
        )
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Delete(':id')
    @Roles('ADMIN')
    async remove(@Param('id', ParseIntPipe) id: number) {
        return firstValueFrom(
            this.catalog.send({ cmd: 'categories.remove' }, id).pipe(timeout(5000)),
        );
    }
}