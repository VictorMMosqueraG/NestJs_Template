import { CreateUserHandler } from '../../../../../src/application/features/users/create-user/commands/create-user.handler.js';
import { CreateUserCommand } from '../../../../../src/application/features/users/create-user/commands/create-user.command.js';
import { User } from '../../../../../src/core/entities/user.entity.js';
import { UserResponseDto } from '../../../../../src/application/features/users/common/dtos/user-response.dto.js';

describe('CreateUserHandler', () => {
  let handler: CreateUserHandler;
  let mockRepo: any;

  beforeEach(() => {
    mockRepo = { create: jest.fn() };
    handler = new CreateUserHandler(mockRepo);
  });

  it('should create and return UserResponseDto', async () => {
    const user = new User('1', 'John', 'john@test.com', true, new Date(), new Date());
    mockRepo.create.mockResolvedValue(user);

    const result = await handler.execute(new CreateUserCommand('John', 'john@test.com'));

    expect(mockRepo.create).toHaveBeenCalledWith({ name: 'John', email: 'john@test.com' });
    expect(result).toBeInstanceOf(UserResponseDto);
    expect(result.id).toBe('1');
    expect(result.name).toBe('John');
  });
});
