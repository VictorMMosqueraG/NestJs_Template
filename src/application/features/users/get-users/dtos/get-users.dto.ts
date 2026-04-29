import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../../../../core/shared/dtos/pagination-query.dto.js';

export class GetUsersQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  email?: string;
}
