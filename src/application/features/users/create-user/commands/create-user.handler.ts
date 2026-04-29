import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import { Inject, Logger } from '@nestjs/common';
import { CreateUserCommand } from './create-user.command.js';
import {
  USER_REPOSITORY,
  type UserRepositoryPort,
} from '../../../../../core/repositories/user.repository.port.js';
import { UserResponseMapper } from '../../common/mappers/user-response.mapper.js';
import { type UserResponseDto } from '../../common/dtos/user-response.dto.js';
import { CreateUserValidator } from '../validators/create-user.validator.js';

@CommandHandler(CreateUserCommand)
export class CreateUserHandler implements ICommandHandler<CreateUserCommand, UserResponseDto> {
  private readonly logger = new Logger(CreateUserHandler.name);

  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(command: CreateUserCommand): Promise<UserResponseDto> {
    CreateUserValidator.validate(command);

    this.logger.log('Creating user');
    const user = await this.userRepository.create({
      name: command.name,
      email: command.email,
    });
    this.logger.log(`User created — id=${user.id}`);

    return UserResponseMapper.toDto(user);
  }
}
