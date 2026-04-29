import { type User } from '../entities/user.entity.js';
import { type BaseRepositoryPort } from './base.repository.port.js';

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

export interface UserRepositoryPort extends BaseRepositoryPort<User> {
  findByEmail(email: string): Promise<User | null>;
  deactivate(id: string): Promise<User | null>;
}
