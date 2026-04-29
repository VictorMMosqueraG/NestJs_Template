import { HttpStatus } from '@nestjs/common';
import { type Response } from 'express';
import { type DomainException } from '../../../core/exceptions/domain.exception.js';
import { type ExceptionHandler } from './exception-handler.interface.js';
import { Message } from '../../../core/shared/messages/message.js';

export class UnknownHandler implements ExceptionHandler {
  handle(exception: DomainException, response: Response): void {
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      type: Message.InternalServerErrorType,
      title: Message.InternalServerErrorTitle,
      detail: exception.message,
    });
  }
}
