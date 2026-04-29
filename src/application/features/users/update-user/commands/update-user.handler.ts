import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import { Inject, Logger } from '@nestjs/common';
import { UpdateUserCommand } from './update-user.command.js';
import {
  USER_REPOSITORY,
  type UserRepositoryPort,
} from '../../../../../core/repositories/user.repository.port.js';
import { NotFoundException } from '../../../../../core/exceptions/not-found.exception.js';
import { stripUndefined } from '../../../../../core/shared/utils/object.utils.js';
import { UserResponseMapper } from '../../common/mappers/user-response.mapper.js';
import { type UserResponseDto } from '../../common/dtos/user-response.dto.js';
import { UpdateUserValidator } from '../validators/update-user.validator.js';

@CommandHandler(UpdateUserCommand)
export class UpdateUserHandler implements ICommandHandler<UpdateUserCommand, UserResponseDto> {
  private readonly logger = new Logger(UpdateUserHandler.name);

  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(command: UpdateUserCommand): Promise<UserResponseDto> {
    UpdateUserValidator.validate(command);

    this.logger.log(`Updating user — id=${command.id}`);
    const data = stripUndefined({ name: command.name, email: command.email });

    const user = await this.userRepository.update(command.id, data);
    if (!user) {
      throw new NotFoundException('User', command.id);
    }
    this.logger.log(`User updated — id=${command.id}`);

    return UserResponseMapper.toDto(user);
  }
}
