import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { Observable, tap } from 'rxjs';

/**
 * Emits structured HTTP access logs with request duration and request correlation ID.
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const request = context.switchToHttp().getRequest<FastifyRequest>();
    const reply = context.switchToHttp().getResponse<FastifyReply>();
    const startedAt = process.hrtime.bigint();

    return next.handle().pipe(
      tap({
        next: () => {
          const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
          this.logger.log(
            `${request.method} ${request.url} ${reply.statusCode} - ${durationMs.toFixed(1)}ms [req:${request.id}]`,
          );
        },
        error: () => {
          const durationMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
          this.logger.warn(
            `${request.method} ${request.url} FAILED - ${durationMs.toFixed(1)}ms [req:${request.id}]`,
          );
        },
      }),
    );
  }
}
