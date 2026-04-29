import { User } from '../../../../core/entities/user.entity.js';
import { type UserDocument } from '../schemas/user.schema.js';
export declare class UserMapper {
    static toDomain(doc: UserDocument): User;
}
