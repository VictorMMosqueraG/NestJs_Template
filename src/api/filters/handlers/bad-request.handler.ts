import { type Response } from 'express';
import { type DomainException } from '../../../core/exceptions/domain.exception.js';
import { type ExceptionHandler } from './exception-handler.interface.js';
import { Message } from '../../../core/shared/messages/message.js';

export class BadRequestHandler implements ExceptionHandler {
  handle(exception: DomainException, response: Response): void {
    response.status(exception.statusCode).json({
      type: Message.BadRequestType,
      title: Message.BadRequestTitle,
      detail: exception.message,
    });
  }
}
