import { DeactivateUserCommand } from '../commands/deactivate-user.command.js';
import { BadRequestException } from '../../../../../core/exceptions/bad-request.exception.js';

export class DeactivateUserValidator {
  static validate(command: DeactivateUserCommand): void {
    if (!command.id || command.id.trim().length === 0) {
      throw new BadRequestException('Id is required');
    }
  }
}
