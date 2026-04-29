import { GetUsersHandler } from '../../../../../src/application/features/users/get-users/queries/get-users.handler.js';
import { GetUsersQuery } from '../../../../../src/application/features/users/get-users/queries/get-users.query.js';
import { User } from '../../../../../src/core/entities/user.entity.js';
import { UserResponseDto } from '../../../../../src/application/features/users/common/dtos/user-response.dto.js';

describe('GetUsersHandler', () => {
  let handler: GetUsersHandler;
  let mockRepo: any;

  beforeEach(() => {
    mockRepo = { findPaginated: jest.fn() };
    handler = new GetUsersHandler(mockRepo);
  });

  it('should return paginated UserResponseDto results', async () => {
    const users = [new User('1', 'John', 'john@test.com', true, new Date(), new Date())];
    mockRepo.findPaginated.mockResolvedValue({ results: users, total: 1 });

    const result = await handler.execute(new GetUsersQuery(1, 10));

    expect(result.results[0]).toBeInstanceOf(UserResponseDto);
    expect(result.total).toBe(1);
    expect(result.page).toBe(1);
  });

  it('should pass filters to repository', async () => {
    mockRepo.findPaginated.mockResolvedValue({ results: [], total: 0 });

    await handler.execute(new GetUsersQuery(1, 10, undefined, undefined, 'John'));

    expect(mockRepo.findPaginated).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { name: 'John' } }),
    );
  });
});
