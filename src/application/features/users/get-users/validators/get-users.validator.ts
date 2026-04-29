import { GetUsersQuery } from '../queries/get-users.query.js';
import { BadRequestException } from '../../../../../core/exceptions/bad-request.exception.js';

export class GetUsersValidator {
  static validate(query: GetUsersQuery): void {
    const errors: string[] = [];

    if (query.page < 1) {
      errors.push('Page must be at least 1');
    }

    if (query.pageSize < 1 || query.pageSize > 100) {
      errors.push('Page size must be between 1 and 100');
    }

    if (query.order && !['asc', 'desc'].includes(query.order)) {
      errors.push('Order must be "asc" or "desc"');
    }

    if (errors.length > 0) {
      throw new BadRequestException(errors.join('; '));
    }
  }
}
