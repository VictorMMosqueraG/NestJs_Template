import { type IQueryHandler } from '@nestjs/cqrs';
import { GetUserQuery } from './get-user.query.js';
import { type UserRepositoryPort } from '../../../../../core/repositories/user.repository.port.js';
import { type User } from '../../../../../core/entities/user.entity.js';
export declare class GetUserHandler implements IQueryHandler<GetUserQuery, User> {
    private readonly userRepository;
    constructor(userRepository: UserRepositoryPort);
    execute(query: GetUserQuery): Promise<User>;
}
