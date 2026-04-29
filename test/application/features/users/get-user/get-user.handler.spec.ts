import { GetUserHandler } from '../../../../../src/application/features/users/get-user/queries/get-user.handler.js';
import { GetUserQuery } from '../../../../../src/application/features/users/get-user/queries/get-user.query.js';
import { User } from '../../../../../src/core/entities/user.entity.js';
import { NotFoundException } from '../../../../../src/core/exceptions/not-found.exception.js';
import { UserResponseDto } from '../../../../../src/application/features/users/common/dtos/user-response.dto.js';

describe('GetUserHandler', () => {
  let handler: GetUserHandler;
  let mockRepo: any;

  beforeEach(() => {
    mockRepo = { findById: jest.fn() };
    handler = new GetUserHandler(mockRepo);
  });

  it('should return UserResponseDto when found', async () => {
    const user = new User('1', 'John', 'john@test.com', true, new Date(), new Date());
    mockRepo.findById.mockResolvedValue(user);

    const result = await handler.execute(new GetUserQuery('1'));
    expect(result).toBeInstanceOf(UserResponseDto);
    expect(result.id).toBe('1');
  });

  it('should throw NotFoundException when not found', async () => {
    mockRepo.findById.mockResolvedValue(null);
    await expect(handler.execute(new GetUserQuery('999'))).rejects.toThrow(NotFoundException);
  });
});
