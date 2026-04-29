import { HttpStatus } from '@nestjs/common';
import { DomainException } from './domain.exception.js';
import { Message } from '../shared/messages/message.js';

export class CircuitBreakerException extends DomainException {
  readonly title = Message.ServiceUnavailableTitle;

  constructor(readonly serviceName: string) {
    super(
      `Service "${serviceName}" is temporarily unavailable`,
      HttpStatus.SERVICE_UNAVAILABLE,
    );
  }
}
