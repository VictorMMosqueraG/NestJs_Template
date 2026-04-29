import { UserMapper } from '../../../../../src/infrastructure/persistence/mongo/mappers/user.mapper.js';
import { User } from '../../../../../src/core/entities/user.entity.js';

describe('UserMapper', () => {
  it('should map document to domain entity', () => {
    const now = new Date();
    const doc = {
      _id: { toString: () => '507f1f77bcf86cd799439011' },
      name: 'John Doe',
      email: 'john@test.com',
      isActive: true,
      deletedAt: null,
      createdAt: now,
      updatedAt: now,
    } as any;

    const user = UserMapper.toDomain(doc);

    expect(user).toBeInstanceOf(User);
    expect(user.id).toBe('507f1f77bcf86cd799439011');
    expect(user.name).toBe('John Doe');
    expect(user.email).toBe('john@test.com');
    expect(user.isActive).toBe(true);
    expect(user.deletedAt).toBeUndefined();
    expect(user.createdAt).toBe(now);
    expect(user.updatedAt).toBe(now);
  });

  it('should map deactivated user with deletedAt', () => {
    const now = new Date();
    const deletedAt = new Date();
    const doc = {
      _id: { toString: () => '507f1f77bcf86cd799439011' },
      name: 'John Doe',
      email: 'john@test.com',
      isActive: false,
      deletedAt,
      createdAt: now,
      updatedAt: now,
    } as any;

    const user = UserMapper.toDomain(doc);

    expect(user.isActive).toBe(false);
    expect(user.deletedAt).toBe(deletedAt);
  });
});
