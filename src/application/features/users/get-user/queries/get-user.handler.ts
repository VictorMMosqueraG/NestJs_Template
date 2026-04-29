import { type IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject, Logger } from '@nestjs/common';
import { GetUserQuery } from './get-user.query.js';
import {
  USER_REPOSITORY,
  type UserRepositoryPort,
} from '../../../../../core/repositories/user.repository.port.js';
import { NotFoundException } from '../../../../../core/exceptions/not-found.exception.js';
import { UserResponseMapper } from '../../common/mappers/user-response.mapper.js';
import { type UserResponseDto } from '../../common/dtos/user-response.dto.js';
import { GetUserValidator } from '../validators/get-user.validator.js';

@QueryHandler(GetUserQuery)
export class GetUserHandler implements IQueryHandler<GetUserQuery, UserResponseDto> {
  private readonly logger = new Logger(GetUserHandler.name);

  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(query: GetUserQuery): Promise<UserResponseDto> {
    GetUserValidator.validate(query);

    this.logger.log(`Fetching user — id=${query.id}`);
    const user = await this.userRepository.findById(query.id);
    if (!user) {
      throw new NotFoundException('User', query.id);
    }

    return UserResponseMapper.toDto(user);
  }
}
