import { Model } from 'mongoose';
import { type UserRepositoryPort } from '../../../../core/repositories/user.repository.port.js';
import { type User } from '../../../../core/entities/user.entity.js';
import { type UserDocument } from '../schemas/user.schema.js';
import { BaseMongoRepository } from './base.mongo.repository.js';
export declare class UserMongoRepository extends BaseMongoRepository<User, UserDocument> implements UserRepositoryPort {
    constructor(model: Model<UserDocument>);
}
