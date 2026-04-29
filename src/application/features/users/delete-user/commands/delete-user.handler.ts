import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import { Inject, Logger } from '@nestjs/common';
import { DeleteUserCommand } from './delete-user.command.js';
import {
  USER_REPOSITORY,
  type UserRepositoryPort,
} from '../../../../../core/repositories/user.repository.port.js';
import { NotFoundException } from '../../../../../core/exceptions/not-found.exception.js';
import { DeleteUserValidator } from '../validators/delete-user.validator.js';

@CommandHandler(DeleteUserCommand)
export class DeleteUserHandler implements ICommandHandler<DeleteUserCommand, void> {
  private readonly logger = new Logger(DeleteUserHandler.name);

  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(command: DeleteUserCommand): Promise<void> {
    DeleteUserValidator.validate(command);

    this.logger.log(`Deleting user — id=${command.id}`);
    const deleted = await this.userRepository.delete(command.id);
    if (!deleted) {
      throw new NotFoundException('User', command.id);
    }
    this.logger.log(`User deleted — id=${command.id}`);
  }
}
