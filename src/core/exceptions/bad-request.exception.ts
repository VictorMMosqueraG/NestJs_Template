import { HttpStatus } from '@nestjs/common';
import { DomainException } from './domain.exception.js';

export class BadRequestException extends DomainException {
  constructor(message: string) {
    super(message, HttpStatus.BAD_REQUEST);
  }
}
