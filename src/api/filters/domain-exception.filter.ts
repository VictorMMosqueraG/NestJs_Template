import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  Logger,
} from '@nestjs/common';
import { type Response } from 'express';
import { DomainException } from '../../core/exceptions/domain.exception.js';
import { NotFoundException } from '../../core/exceptions/not-found.exception.js';
import { BadRequestException } from '../../core/exceptions/bad-request.exception.js';
import { ConflictException } from '../../core/exceptions/conflict.exception.js';
import { WrapperException } from '../../core/exceptions/wrapper.exception.js';
import { CircuitBreakerException } from '../../core/exceptions/circuit-breaker.exception.js';
import { type ExceptionHandler } from './handlers/exception-handler.interface.js';
import { NotFoundHandler } from './handlers/not-found.handler.js';
import { BadRequestHandler } from './handlers/bad-request.handler.js';
import { ConflictHandler } from './handlers/conflict.handler.js';
import { WrapperHandler } from './handlers/wrapper.handler.js';
import { CircuitBreakerHandler } from './handlers/circuit-breaker.handler.js';
import { UnknownHandler } from './handlers/unknown.handler.js';

type ExceptionConstructor = new (...args: any[]) => DomainException;

@Catch(DomainException)
export class DomainExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(DomainExceptionFilter.name);
  private readonly handlers: Map<ExceptionConstructor, ExceptionHandler>;
  private readonly fallback: ExceptionHandler;

  constructor() {
    this.handlers = new Map<ExceptionConstructor, ExceptionHandler>([
      [NotFoundException, new NotFoundHandler()],
      [BadRequestException, new BadRequestHandler()],
      [ConflictException, new ConflictHandler()],
      [WrapperException, new WrapperHandler()],
      [CircuitBreakerException, new CircuitBreakerHandler()],
    ]);
    this.fallback = new UnknownHandler();
  }

  catch(exception: DomainException, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const request = host.switchToHttp().getRequest();

    this.logger.warn(
      `${request.method} ${request.url} — ${exception.statusCode} ${exception.constructor.name}: ${exception.message}`,
    );

    const handler = this.resolveHandler(exception);
    handler.handle(exception, response);
  }

  private resolveHandler(exception: DomainException): ExceptionHandler {
    for (const [type, handler] of this.handlers) {
      if (exception instanceof type) return handler;
    }
    return this.fallback;
  }
}
