import { Controller, Post, Body, Inject, UseGuards, Req, Get } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom, timeout } from "rxjs";
import { OpenShiftDto } from "./dto/open-shift.dto.js";
import { CloseShiftDto } from "./dto/close-shift.dto.js";
import { JwtAuthGuard } from "../../guards/jwt-auth.guard.js";
import { RolesGuard } from "../../guards/roles.guard.js";
import { Roles } from "../../decorators/roles.decorator.js";

@Controller('shifts')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'STAFF')
export class ShiftsController {
    constructor(
        @Inject('ORDERS_CLIENT') private readonly ordersClient: ClientProxy,
    ) {}

    @Post('open')
    async openShift(@Body() dto: OpenShiftDto, @Req() req: any) {
        const cashierId = req.user.id;
        const payload = { ...dto, cashierId };

        return firstValueFrom(
            this.ordersClient.send({ cmd: 'shifts.open'}, payload).pipe(timeout(5000)),
        );
    }

    @Post('close')
    async closeShift(@Body() dto: CloseShiftDto, @Req() req: any) {
        const cashierId = req.user.id;
        const payload = { ...dto, cashierId };

        return firstValueFrom(
            this.ordersClient.send({ cmd: 'shifts.close' }, payload).pipe(timeout(5000)),
        );
    }

    @Get()
    async getAllShifts() {
        return firstValueFrom(
            this.ordersClient.send({ cmd: 'shifts.findAll' }, {}).pipe(timeout(5000)),
        );
    }
}