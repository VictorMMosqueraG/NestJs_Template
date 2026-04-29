import { type User } from '../entities/user.entity.js';
import { type BaseRepositoryPort } from './base.repository.port.js';
export declare const USER_REPOSITORY: unique symbol;
export interface UserRepositoryPort extends BaseRepositoryPort<User> {
}
