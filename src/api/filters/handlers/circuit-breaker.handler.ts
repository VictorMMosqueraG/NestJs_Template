import { type Response } from 'express';
import { type DomainException } from '../../../core/exceptions/domain.exception.js';
import { type CircuitBreakerException } from '../../../core/exceptions/circuit-breaker.exception.js';
import { Message } from '../../../core/shared/messages/message.js';
import { type ExceptionHandler } from './exception-handler.interface.js';

export class CircuitBreakerHandler implements ExceptionHandler {
  handle(exception: DomainException, response: Response): void {
    const cbException = exception as CircuitBreakerException;

    response.status(cbException.statusCode).json({
      type: Message.ServiceUnavailableType,
      title: cbException.title,
      detail: cbException.message,
      service: cbException.serviceName,
    });
  }
}
