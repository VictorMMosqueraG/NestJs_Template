import { GetUserByEmailQuery } from '../queries/get-user-by-email.query.js';
import { BadRequestException } from '../../../../../core/exceptions/bad-request.exception.js';

export class GetUserByEmailValidator {
  static validate(query: GetUserByEmailQuery): void {
    if (!query.email || query.email.trim().length === 0) {
      throw new BadRequestException('Email is required');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(query.email)) {
      throw new BadRequestException('Email format is invalid');
    }
  }
}
