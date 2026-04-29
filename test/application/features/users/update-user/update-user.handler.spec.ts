import { UpdateUserHandler } from '../../../../../src/application/features/users/update-user/commands/update-user.handler.js';
import { UpdateUserCommand } from '../../../../../src/application/features/users/update-user/commands/update-user.command.js';
import { User } from '../../../../../src/core/entities/user.entity.js';
import { NotFoundException } from '../../../../../src/core/exceptions/not-found.exception.js';
import { UserResponseDto } from '../../../../../src/application/features/users/common/dtos/user-response.dto.js';

describe('UpdateUserHandler', () => {
  let handler: UpdateUserHandler;
  let mockRepo: any;

  beforeEach(() => {
    mockRepo = { update: jest.fn() };
    handler = new UpdateUserHandler(mockRepo);
  });

  it('should update and return UserResponseDto', async () => {
    const user = new User('1', 'Jane', 'jane@test.com', true, new Date(), new Date());
    mockRepo.update.mockResolvedValue(user);

    const result = await handler.execute(new UpdateUserCommand('1', 'Jane'));
    expect(result).toBeInstanceOf(UserResponseDto);
    expect(result.name).toBe('Jane');
  });

  it('should strip undefined from command properties', async () => {
    mockRepo.update.mockResolvedValue(new User('1', 'Jane', 'j@t.com', true, new Date(), new Date()));

    await handler.execute(new UpdateUserCommand('1', 'Jane', undefined));
    expect(mockRepo.update).toHaveBeenCalledWith('1', { name: 'Jane' });
  });

  it('should throw NotFoundException when not found', async () => {
    mockRepo.update.mockResolvedValue(null);
    await expect(handler.execute(new UpdateUserCommand('999', 'Test'))).rejects.toThrow(NotFoundException);
  });
});
