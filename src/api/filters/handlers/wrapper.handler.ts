import { type Response } from 'express';
import { type DomainException } from '../../../core/exceptions/domain.exception.js';
import { type WrapperException } from '../../../core/exceptions/wrapper.exception.js';
import { type ExceptionHandler } from './exception-handler.interface.js';

export class WrapperHandler implements ExceptionHandler {
  handle(exception: DomainException, response: Response): void {
    const wrapperException = exception as WrapperException;

    response.status(wrapperException.statusCode).json({
      title: wrapperException.title,
      source: wrapperException.source,
      message: wrapperException.message,
    });
  }
}
