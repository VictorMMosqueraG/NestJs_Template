import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModel, UserSchema } from './persistence/mongo/schemas/user.schema.js';
import { UserMongoRepository } from './persistence/mongo/repositories/user.mongo.repository.js';
import { USER_REPOSITORY } from '../core/repositories/user.repository.port.js';
import { NOTIFICATION_SERVICE } from '../application/interfaces/wrapper/notification.interface.js';
import { AcmeNotificationWrapper } from './wrappers/acme-notification.wrapper.js';
import { HEADER_CONTEXT_SERVICE } from './interfaces/service/header-context.interface.js';
import { HeaderContextService } from './services/header-context.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: UserModel.name, schema: UserSchema }]),
  ],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: UserMongoRepository,
    },
    {
      provide: NOTIFICATION_SERVICE,
      useClass: AcmeNotificationWrapper,
    },
    {
      provide: HEADER_CONTEXT_SERVICE,
      useClass: HeaderContextService,
    },
  ],
  exports: [USER_REPOSITORY, NOTIFICATION_SERVICE, HEADER_CONTEXT_SERVICE],
})
export class InfrastructureModule {}
