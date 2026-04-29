import { type SendNotificationRequestDto } from '../dtos/send-notification-request.dto.js';

export class SendNotificationCommand {
  constructor(public readonly dto: SendNotificationRequestDto) {}
}
