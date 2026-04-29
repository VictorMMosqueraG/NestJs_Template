import { type User } from '../../../../../core/entities/user.entity.js';
import { UserResponseDto } from '../dtos/user-response.dto.js';

export class UserResponseMapper {
  static toDto(user: User): UserResponseDto {
    return new UserResponseDto(
      user.id,
      user.name,
      user.email,
      user.isActive,
      user.createdAt,
      user.updatedAt,
    );
  }

  static toDtoList(users: User[]): UserResponseDto[] {
    return users.map(UserResponseMapper.toDto);
  }
}
