import { Module } from '@nestjs/common';
import { ApplicationModule } from '../application/application.module.js';
import { UserController } from './controllers/user.controller.js';

@Module({
  imports: [ApplicationModule],
  controllers: [UserController],
})
export class ApiModule {}
