import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { InfrastructureModule } from '../infrastructure/infrastructure.module.js';
import { CreateUserHandler } from './features/users/create-user/commands/create-user.handler.js';
import { GetUserHandler } from './features/users/get-user/queries/get-user.handler.js';
import { GetUsersHandler } from './features/users/get-users/queries/get-users.handler.js';
import { GetUserByEmailHandler } from './features/users/get-user-by-email/queries/get-user-by-email.handler.js';
import { UpdateUserHandler } from './features/users/update-user/commands/update-user.handler.js';
import { DeleteUserHandler } from './features/users/delete-user/commands/delete-user.handler.js';
import { DeactivateUserHandler } from './features/users/deactivate-user/commands/deactivate-user.handler.js';
import { SendNotificationHandler } from './features/notifications/send-notification/commands/send-notification.handler.js';

const CommandHandlers = [
  CreateUserHandler,
  UpdateUserHandler,
  DeleteUserHandler,
  DeactivateUserHandler,
  SendNotificationHandler,
];

const QueryHandlers = [
  GetUserHandler,
  GetUsersHandler,
  GetUserByEmailHandler,
];

@Module({
  imports: [CqrsModule, InfrastructureModule],
  providers: [...CommandHandlers, ...QueryHandlers],
  exports: [CqrsModule],
})
export class ApplicationModule {}
