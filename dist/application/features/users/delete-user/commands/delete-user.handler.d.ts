import { type ICommandHandler } from '@nestjs/cqrs';
import { DeleteUserCommand } from './delete-user.command.js';
import { type UserRepositoryPort } from '../../../../../core/repositories/user.repository.port.js';
export declare class DeleteUserHandler implements ICommandHandler<DeleteUserCommand, void> {
    private readonly userRepository;
    constructor(userRepository: UserRepositoryPort);
    execute(command: DeleteUserCommand): Promise<void>;
}
