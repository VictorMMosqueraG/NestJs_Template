import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { type UserRepositoryPort } from '../../../../core/repositories/user.repository.port.js';
import { type User } from '../../../../core/entities/user.entity.js';
import { type UserDocument, UserModel } from '../schemas/user.schema.js';
import { UserMapper } from '../mappers/user.mapper.js';
import { BaseMongoRepository } from './base.mongo.repository.js';

@Injectable()
export class UserMongoRepository
  extends BaseMongoRepository<User, UserDocument>
  implements UserRepositoryPort
{
  private readonly log = new Logger(UserMongoRepository.name);

  constructor(
    @InjectModel(UserModel.name)
    model: Model<UserDocument>,
  ) {
    super(model, UserMapper.toDomain);
  }

  async findByEmail(email: string): Promise<User | null> {
    this.log.log(`Finding user by email — email=${email}`);
    const doc = await this.model.findOne({ email }).exec();
    return doc ? this.toDomain(doc) : null;
  }

  async deactivate(id: string): Promise<User | null> {
    this.log.log(`Deactivating user — id=${id}`);
    const doc = await this.model
      .findByIdAndUpdate(
        id,
        { isActive: false, deletedAt: new Date() },
        { new: true },
      )
      .exec();
    return doc ? this.toDomain(doc as unknown as UserDocument) : null;
  }
}
