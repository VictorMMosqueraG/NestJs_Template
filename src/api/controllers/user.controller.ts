import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateUserCommand } from '../../application/features/users/create-user/commands/create-user.command.js';
import { CreateUserDto } from '../../application/features/users/create-user/dtos/create-user.dto.js';
import { GetUserQuery } from '../../application/features/users/get-user/queries/get-user.query.js';
import { GetUsersQuery } from '../../application/features/users/get-users/queries/get-users.query.js';
import { GetUsersQueryDto } from '../../application/features/users/get-users/dtos/get-users.dto.js';
import { UpdateUserCommand } from '../../application/features/users/update-user/commands/update-user.command.js';
import { UpdateUserDto } from '../../application/features/users/update-user/dtos/update-user.dto.js';
import { DeleteUserCommand } from '../../application/features/users/delete-user/commands/delete-user.command.js';
import { DeactivateUserCommand } from '../../application/features/users/deactivate-user/commands/deactivate-user.command.js';
import { GetUserByEmailQuery } from '../../application/features/users/get-user-by-email/queries/get-user-by-email.query.js';
import { ResultDataDto, ResultDto } from '../../core/shared/dtos/result.dto.js';
import { type PaginatedResultDto } from '../../core/shared/dtos/paginated-result.dto.js';
import { type UserResponseDto } from '../../application/features/users/common/dtos/user-response.dto.js';
import { Message } from '../../core/shared/messages/message.js';

@ApiTags('Users')
@Controller('users')
export class UserController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateUserDto): Promise<ResultDataDto<UserResponseDto>> {
    const user = await this.commandBus.execute(
      new CreateUserCommand(dto.name, dto.email),
    );
    return ResultDataDto.success(user);
  }

  @Get()
  async findAll(@Query() dto: GetUsersQueryDto): Promise<PaginatedResultDto<UserResponseDto>> {
    return this.queryBus.execute(
      new GetUsersQuery(dto.page, dto.page_size, dto.sort, dto.order, dto.name, dto.email),
    );
  }

  @Get('by-email/:email')
  async findByEmail(@Param('email') email: string): Promise<ResultDataDto<UserResponseDto>> {
    const user = await this.queryBus.execute(new GetUserByEmailQuery(email));
    return ResultDataDto.success(user);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ResultDataDto<UserResponseDto>> {
    const user = await this.queryBus.execute(new GetUserQuery(id));
    return ResultDataDto.success(user);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateUserDto): Promise<ResultDataDto<UserResponseDto>> {
    const user = await this.commandBus.execute(
      new UpdateUserCommand(id, dto.name, dto.email),
    );
    return ResultDataDto.success(user);
  }

  @Patch(':id/deactivate')
  async deactivate(@Param('id') id: string): Promise<ResultDto> {
    await this.commandBus.execute(new DeactivateUserCommand(id));
    return ResultDto.success(Message.deactivatedSuccessfully('User'));
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ResultDto> {
    await this.commandBus.execute(new DeleteUserCommand(id));
    return ResultDto.success(Message.deletedSuccessfully('User'));
  }
}
