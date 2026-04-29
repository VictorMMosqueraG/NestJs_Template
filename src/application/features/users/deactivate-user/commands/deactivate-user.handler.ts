import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import { Inject, Logger } from '@nestjs/common';
import { DeactivateUserCommand } from './deactivate-user.command.js';
import {
  USER_REPOSITORY,
  type UserRepositoryPort,
} from '../../../../../core/repositories/user.repository.port.js';
import { NotFoundException } from '../../../../../core/exceptions/not-found.exception.js';
import { DeactivateUserValidator } from '../validators/deactivate-user.validator.js';

@CommandHandler(DeactivateUserCommand)
export class DeactivateUserHandler implements ICommandHandler<DeactivateUserCommand, void> {
  private readonly logger = new Logger(DeactivateUserHandler.name);

  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(command: DeactivateUserCommand): Promise<void> {
    DeactivateUserValidator.validate(command);

    this.logger.log(`Deactivating user — id=${command.id}`);
    const user = await this.userRepository.deactivate(command.id);
    if (!user) {
      throw new NotFoundException('User', command.id);
    }
    this.logger.log(`User deactivated — id=${command.id}`);
  }
}
