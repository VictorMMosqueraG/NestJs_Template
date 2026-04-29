import { HttpStatus } from '@nestjs/common';

export class DomainException extends Error {
  constructor(
    message: string,
    readonly statusCode: HttpStatus,
  ) {
    super(message);
  }
}
