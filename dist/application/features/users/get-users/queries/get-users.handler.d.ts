import { type IQueryHandler } from '@nestjs/cqrs';
import { GetUsersQuery } from './get-users.query.js';
import { type UserRepositoryPort } from '../../../../../core/repositories/user.repository.port.js';
import { type User } from '../../../../../core/entities/user.entity.js';
import { PaginatedResultDto } from '../../../../../core/shared/dtos/paginated-result.dto.js';
export declare class GetUsersHandler implements IQueryHandler<GetUsersQuery, PaginatedResultDto<User>> {
    private readonly userRepository;
    constructor(userRepository: UserRepositoryPort);
    execute(query: GetUsersQuery): Promise<PaginatedResultDto<User>>;
}
