import { type IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject, Logger } from '@nestjs/common';
import { GetUsersQuery } from './get-users.query.js';
import {
  USER_REPOSITORY,
  type UserRepositoryPort,
} from '../../../../../core/repositories/user.repository.port.js';
import { PaginatedResultDto } from '../../../../../core/shared/dtos/paginated-result.dto.js';
import { UserResponseMapper } from '../../common/mappers/user-response.mapper.js';
import { type UserResponseDto } from '../../common/dtos/user-response.dto.js';
import { GetUsersValidator } from '../validators/get-users.validator.js';
import { stripUndefined } from '../../../../../core/shared/utils/object.utils.js';

@QueryHandler(GetUsersQuery)
export class GetUsersHandler
  implements IQueryHandler<GetUsersQuery, PaginatedResultDto<UserResponseDto>>
{
  private readonly logger = new Logger(GetUsersHandler.name);

  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(query: GetUsersQuery): Promise<PaginatedResultDto<UserResponseDto>> {
    GetUsersValidator.validate(query);

    const filters = stripUndefined({ name: query.name, email: query.email });

    this.logger.log(`Fetching users — page=${query.page} pageSize=${query.pageSize}`);

    const { results, total } = await this.userRepository.findPaginated({
      page: query.page,
      pageSize: query.pageSize,
      sort: query.sort,
      order: query.order,
      filters,
    });

    this.logger.log(`Users fetched — total=${total}`);

    return PaginatedResultDto.success(
      total,
      query.page,
      query.pageSize,
      UserResponseMapper.toDtoList(results),
    );
  }
}
