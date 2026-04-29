import { UpdateUserCommand } from '../commands/update-user.command.js';
import { BadRequestException } from '../../../../../core/exceptions/bad-request.exception.js';

export class UpdateUserValidator {
  static validate(command: UpdateUserCommand): void {
    const errors: string[] = [];

    if (!command.id || command.id.trim().length === 0) {
      errors.push('Id is required');
    }

    if (command.name !== undefined && command.name.trim().length === 0) {
      errors.push('Name cannot be empty');
    }

    if (command.email !== undefined) {
      if (command.email.trim().length === 0) {
        errors.push('Email cannot be empty');
      } else if (!UpdateUserValidator.isValidEmail(command.email)) {
        errors.push('Email format is invalid');
      }
    }

    if (command.name === undefined && command.email === undefined) {
      errors.push('At least one field must be provided for update');
    }

    if (errors.length > 0) {
      throw new BadRequestException(errors.join('; '));
    }
  }

  private static isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
