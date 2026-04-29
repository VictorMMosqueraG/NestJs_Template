import { type ICommandHandler } from '@nestjs/cqrs';
import { SendNotificationCommand } from './send-notification.command.js';
import { type NotificationPort } from '../../../../interfaces/wrapper/notification.interface.js';
import { type SendNotificationResponseDto } from '../dtos/send-notification-response.dto.js';
import { ResultDataDto } from '../../../../../core/shared/dtos/result.dto.js';
export declare class SendNotificationHandler implements ICommandHandler<SendNotificationCommand, ResultDataDto<SendNotificationResponseDto>> {
    private readonly notificationService;
    constructor(notificationService: NotificationPort);
    execute(command: SendNotificationCommand): Promise<ResultDataDto<SendNotificationResponseDto>>;
}
