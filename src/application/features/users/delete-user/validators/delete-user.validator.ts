import { DeleteUserCommand } from '../commands/delete-user.command.js';
import { BadRequestException } from '../../../../../core/exceptions/bad-request.exception.js';

export class DeleteUserValidator {
  static validate(command: DeleteUserCommand): void {
    if (!command.id || command.id.trim().length === 0) {
      throw new BadRequestException('Id is required');
    }
  }
}
