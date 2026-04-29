import { type SendNotificationRequestDto } from '../../features/notifications/send-notification/dtos/send-notification-request.dto.js';
import { type SendNotificationResponseDto } from '../../features/notifications/send-notification/dtos/send-notification-response.dto.js';
export declare const NOTIFICATION_SERVICE: unique symbol;
export interface NotificationPort {
    send(dto: SendNotificationRequestDto): Promise<SendNotificationResponseDto>;
}
