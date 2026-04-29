import { User } from '../../../../core/entities/user.entity.js';
import { type UserDocument } from '../schemas/user.schema.js';

export class UserMapper {
  static toDomain(doc: UserDocument): User {
    return new User(
      doc._id.toString(),
      doc.name,
      doc.email,
      doc.isActive,
      doc.createdAt,
      doc.updatedAt,
      doc.deletedAt ?? undefined,
    );
  }
}
