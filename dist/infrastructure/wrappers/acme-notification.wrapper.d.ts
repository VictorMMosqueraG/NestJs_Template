import { ConfigService } from '@nestjs/config';
import { type NotificationPort } from '../../application/interfaces/wrapper/notification.interface.js';
import { type SendNotificationRequestDto } from '../../application/features/notifications/send-notification/dtos/send-notification-request.dto.js';
import { type SendNotificationResponseDto } from '../../application/features/notifications/send-notification/dtos/send-notification-response.dto.js';
import { type HeaderContextServicePort } from '../interfaces/service/header-context.interface.js';
export declare class AcmeNotificationWrapper implements NotificationPort {
    private readonly configService;
    private readonly headerContext;
    private readonly logger;
    private readonly notificationUrl;
    constructor(configService: ConfigService, headerContext: HeaderContextServicePort);
    send(dto: SendNotificationRequestDto): Promise<SendNotificationResponseDto>;
}
