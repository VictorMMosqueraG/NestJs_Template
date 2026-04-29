import { GetUserQuery } from '../queries/get-user.query.js';
import { BadRequestException } from '../../../../../core/exceptions/bad-request.exception.js';

export class GetUserValidator {
  static validate(query: GetUserQuery): void {
    if (!query.id || query.id.trim().length === 0) {
      throw new BadRequestException('Id is required');
    }
  }
}
