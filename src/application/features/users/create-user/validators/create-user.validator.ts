import { CreateUserCommand } from '../commands/create-user.command.js';
import { BadRequestException } from '../../../../../core/exceptions/bad-request.exception.js';

export class CreateUserValidator {
  static validate(command: CreateUserCommand): void {
    const errors: string[] = [];

    if (!command.name || command.name.trim().length === 0) {
      errors.push('Name is required');
    }

    if (!command.email || command.email.trim().length === 0) {
      errors.push('Email is required');
    } else if (!CreateUserValidator.isValidEmail(command.email)) {
      errors.push('Email format is invalid');
    }

    if (errors.length > 0) {
      throw new BadRequestException(errors.join('; '));
    }
  }

  private static isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
