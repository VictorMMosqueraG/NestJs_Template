import { type ICommandHandler } from '@nestjs/cqrs';
import { UpdateUserCommand } from './update-user.command.js';
import { type UserRepositoryPort } from '../../../../../core/repositories/user.repository.port.js';
import { type User } from '../../../../../core/entities/user.entity.js';
export declare class UpdateUserHandler implements ICommandHandler<UpdateUserCommand, User> {
    private readonly userRepository;
    constructor(userRepository: UserRepositoryPort);
    execute(command: UpdateUserCommand): Promise<User>;
}
