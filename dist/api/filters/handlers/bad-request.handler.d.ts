import { type Response } from 'express';
import { type DomainException } from '../../../core/exceptions/domain.exception.js';
import { type ExceptionHandler } from './exception-handler.interface.js';
export declare class BadRequestHandler implements ExceptionHandler {
    handle(exception: DomainException, response: Response): void;
}
