import { type HttpStatus } from '@nestjs/common';
import { DomainException } from './domain.exception.js';
import { Message } from '../shared/messages/message.js';

export class WrapperException extends DomainException {
  readonly title: string;

  constructor(
    message: string,
    readonly source: string,
    statusCode: HttpStatus,
  ) {
    super(message, statusCode);
    this.title = Message.ExternalServiceError;
  }
}
