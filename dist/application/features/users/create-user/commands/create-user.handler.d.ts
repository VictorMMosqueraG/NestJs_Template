import { type ICommandHandler } from '@nestjs/cqrs';
import { CreateUserCommand } from './create-user.command.js';
import { type UserRepositoryPort } from '../../../../../core/repositories/user.repository.port.js';
import { type User } from '../../../../../core/entities/user.entity.js';
export declare class CreateUserHandler implements ICommandHandler<CreateUserCommand, User> {
    private readonly userRepository;
    constructor(userRepository: UserRepositoryPort);
    execute(command: CreateUserCommand): Promise<User>;
}
