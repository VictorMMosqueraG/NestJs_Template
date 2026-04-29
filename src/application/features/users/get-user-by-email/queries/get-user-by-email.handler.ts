import { type IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject, Logger } from '@nestjs/common';
import { GetUserByEmailQuery } from './get-user-by-email.query.js';
import {
  USER_REPOSITORY,
  type UserRepositoryPort,
} from '../../../../../core/repositories/user.repository.port.js';
import { NotFoundException } from '../../../../../core/exceptions/not-found.exception.js';
import { UserResponseMapper } from '../../common/mappers/user-response.mapper.js';
import { type UserResponseDto } from '../../common/dtos/user-response.dto.js';
import { GetUserByEmailValidator } from '../validators/get-user-by-email.validator.js';

@QueryHandler(GetUserByEmailQuery)
export class GetUserByEmailHandler implements IQueryHandler<GetUserByEmailQuery, UserResponseDto> {
  private readonly logger = new Logger(GetUserByEmailHandler.name);

  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(query: GetUserByEmailQuery): Promise<UserResponseDto> {
    GetUserByEmailValidator.validate(query);

    this.logger.log(`Fetching user by email — email=${query.email}`);
    const user = await this.userRepository.findByEmail(query.email);
    if (!user) {
      throw new NotFoundException('User', query.email);
    }

    return UserResponseMapper.toDto(user);
  }
}
