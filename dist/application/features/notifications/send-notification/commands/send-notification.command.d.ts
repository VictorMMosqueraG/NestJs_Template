import { type SendNotificationRequestDto } from '../dtos/send-notification-request.dto.js';
export declare class SendNotificationCommand {
    readonly dto: SendNotificationRequestDto;
    constructor(dto: SendNotificationRequestDto);
}
