import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateUserDto } from '../../application/features/users/create-user/dtos/create-user.dto.js';
import { GetUsersQueryDto } from '../../application/features/users/get-users/dtos/get-users.dto.js';
import { UpdateUserDto } from '../../application/features/users/update-user/dtos/update-user.dto.js';
import { ResultDataDto, ResultDto } from '../../core/shared/dtos/result.dto.js';
import { type PaginatedResultDto } from '../../core/shared/dtos/paginated-result.dto.js';
import { type User } from '../../core/entities/user.entity.js';
export declare class UserController {
    private readonly commandBus;
    private readonly queryBus;
    constructor(commandBus: CommandBus, queryBus: QueryBus);
    create(dto: CreateUserDto): Promise<ResultDataDto<User>>;
    findAll(dto: GetUsersQueryDto): Promise<PaginatedResultDto<User>>;
    findById(id: string): Promise<ResultDataDto<User>>;
    update(id: string, dto: UpdateUserDto): Promise<ResultDataDto<User>>;
    delete(id: string): Promise<ResultDto>;
}
