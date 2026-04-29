import { type Response } from 'express';
import { type DomainException } from '../../../core/exceptions/domain.exception.js';
export interface ExceptionHandler {
    handle(exception: DomainException, response: Response): void;
}
