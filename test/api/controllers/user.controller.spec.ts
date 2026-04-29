import { UserController } from '../../../src/api/controllers/user.controller.js';
import { ResultDataDto, ResultDto } from '../../../src/core/shared/dtos/result.dto.js';
import { UserResponseDto } from '../../../src/application/features/users/common/dtos/user-response.dto.js';
import { PaginatedResultDto } from '../../../src/core/shared/dtos/paginated-result.dto.js';
import { Message } from '../../../src/core/shared/messages/message.js';

describe('UserController', () => {
  let controller: UserController;
  let mockCommandBus: any;
  let mockQueryBus: any;

  const now = new Date();
  const userDto = new UserResponseDto('1', 'John', 'john@test.com', true, now, now);

  beforeEach(() => {
    mockCommandBus = { execute: jest.fn() };
    mockQueryBus = { execute: jest.fn() };
    controller = new UserController(mockCommandBus, mockQueryBus);
  });

  describe('create', () => {
    it('should create and return ResultDataDto', async () => {
      mockCommandBus.execute.mockResolvedValue(userDto);

      const result = await controller.create({ name: 'John', email: 'john@test.com' } as any);

      expect(result).toBeInstanceOf(ResultDataDto);
      expect(result.results).toBe(userDto);
    });
  });

  describe('findAll', () => {
    it('should return paginated results', async () => {
      const paginated = PaginatedResultDto.success(1, 1, 10, [userDto]);
      mockQueryBus.execute.mockResolvedValue(paginated);

      const result = await controller.findAll({ page: 1, page_size: 10 } as any);

      expect(result).toBe(paginated);
    });
  });

  describe('findByEmail', () => {
    it('should return user wrapped in ResultDataDto', async () => {
      mockQueryBus.execute.mockResolvedValue(userDto);

      const result = await controller.findByEmail('john@test.com');

      expect(result).toBeInstanceOf(ResultDataDto);
      expect(result.results).toBe(userDto);
    });
  });

  describe('findById', () => {
    it('should return user wrapped in ResultDataDto', async () => {
      mockQueryBus.execute.mockResolvedValue(userDto);

      const result = await controller.findById('1');

      expect(result).toBeInstanceOf(ResultDataDto);
      expect(result.results).toBe(userDto);
    });
  });

  describe('update', () => {
    it('should update and return ResultDataDto', async () => {
      mockCommandBus.execute.mockResolvedValue(userDto);

      const result = await controller.update('1', { name: 'Jane' } as any);

      expect(result).toBeInstanceOf(ResultDataDto);
      expect(result.results).toBe(userDto);
    });
  });

  describe('deactivate', () => {
    it('should deactivate and return ResultDto', async () => {
      mockCommandBus.execute.mockResolvedValue(undefined);

      const result = await controller.deactivate('1');

      expect(result).toBeInstanceOf(ResultDto);
      expect(result.message).toBe(Message.deactivatedSuccessfully('User'));
    });
  });

  describe('delete', () => {
    it('should delete and return ResultDto', async () => {
      mockCommandBus.execute.mockResolvedValue(undefined);

      const result = await controller.delete('1');

      expect(result).toBeInstanceOf(ResultDto);
      expect(result.message).toBe(Message.deletedSuccessfully('User'));
    });
  });
});
