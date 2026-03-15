import { Catch, ArgumentsHost, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";
import { Response } from "express";
import { timestamp } from "rxjs";

@Catch()
export class RpcExceptionFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        if (exception instanceof HttpException) {
            const status = exception.getStatus();
            return response.status(status).json(exception.getResponse());
        }

        const status =
            exception?.message?.statusCode ||
            exception?.response?.statusCode ||
            exception?.statusCode ||
            exception?.status ||
            HttpStatus.INTERNAL_SERVER_ERROR;

        const errorType =
            exception?.message?.error ||
            exception?.error ||
            'Error';

        response.status(status).json({
            error: errorType,
            timestamp: new Date().toISOString(),
        });
    }
}