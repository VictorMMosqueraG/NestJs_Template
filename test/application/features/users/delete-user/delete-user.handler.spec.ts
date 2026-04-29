import { DeleteUserHandler } from '../../../../../src/application/features/users/delete-user/commands/delete-user.handler.js';
import { DeleteUserCommand } from '../../../../../src/application/features/users/delete-user/commands/delete-user.command.js';
import { NotFoundException } from '../../../../../src/core/exceptions/not-found.exception.js';

describe('DeleteUserHandler', () => {
  let handler: DeleteUserHandler;
  let mockRepo: any;

  beforeEach(() => {
    mockRepo = { delete: jest.fn() };
    handler = new DeleteUserHandler(mockRepo);
  });

  it('should delete successfully', async () => {
    mockRepo.delete.mockResolvedValue(true);
    await expect(handler.execute(new DeleteUserCommand('1'))).resolves.toBeUndefined();
  });

  it('should throw NotFoundException when not found', async () => {
    mockRepo.delete.mockResolvedValue(false);
    await expect(handler.execute(new DeleteUserCommand('999'))).rejects.toThrow(NotFoundException);
  });
});
