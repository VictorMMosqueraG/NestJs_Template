import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import { Inject, Logger } from '@nestjs/common';
import { SendNotificationCommand } from './send-notification.command.js';
import {
  NOTIFICATION_SERVICE,
  type NotificationPort,
} from '../../../../interfaces/wrapper/notification.interface.js';
import { type SendNotificationResponseDto } from '../dtos/send-notification-response.dto.js';
import { ResultDataDto } from '../../../../../core/shared/dtos/result.dto.js';

@CommandHandler(SendNotificationCommand)
export class SendNotificationHandler implements ICommandHandler<SendNotificationCommand, ResultDataDto<SendNotificationResponseDto>> {
  private readonly logger = new Logger(SendNotificationHandler.name);

  constructor(
    @Inject(NOTIFICATION_SERVICE)
    private readonly notificationService: NotificationPort,
  ) {}

  async execute(command: SendNotificationCommand): Promise<ResultDataDto<SendNotificationResponseDto>> {
    this.logger.log('Sending notification');
    const result = await this.notificationService.send(command.dto);
    this.logger.log('Notification sent');
    return ResultDataDto.success(result);
  }
}
