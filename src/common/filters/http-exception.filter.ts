import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        let status =
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;

        let message = 'An error occurred';
        let errors: string[] = [];

        // Handle HttpExceptions with proper message extraction
        if (exception instanceof HttpException) {
            const res = exception.getResponse();
            if (typeof res === 'string') {
                message = res;
                errors = [res];
            } else if (typeof res === 'object') {
                const resp = res as Record<string, any>;
                message = resp.message || message;

                if (Array.isArray(resp.message)) {
                    message = 'Validation error';
                    errors = resp.message;
                } else if (resp.errors) {
                    errors = Array.isArray(resp.errors)
                        ? resp.errors
                        : [resp.errors];
                } else {
                    errors = [message];
                }
            }
        } else {
            // non-HTTP exceptions
            errors = [exception.message || 'Unexpected error'];
        }

        response.status(status).json({
            success: false,
            message,
            errors,
        });
    }
}
