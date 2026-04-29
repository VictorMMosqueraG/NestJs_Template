import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { type NotificationPort } from '../../application/interfaces/wrapper/notification.interface.js';
import { type SendNotificationRequestDto } from '../../application/features/notifications/send-notification/dtos/send-notification-request.dto.js';
import { type SendNotificationResponseDto } from '../../application/features/notifications/send-notification/dtos/send-notification-response.dto.js';
import {
  HEADER_CONTEXT_SERVICE,
  type HeaderContextServicePort,
} from '../interfaces/service/header-context.interface.js';
import { BaseWrapper } from './base.wrapper.js';

@Injectable()
export class AcmeNotificationWrapper extends BaseWrapper implements NotificationPort {

  private readonly notificationUrl: string;

  constructor(
    configService: ConfigService,
    @Inject(HEADER_CONTEXT_SERVICE)
    private readonly headerContext: HeaderContextServicePort,
  ) {
    super('AcmeNotification', configService);
    this.notificationUrl = configService.get<string>('ACME_NOTIFICATION_URL')!;
  }

  async send(dto: SendNotificationRequestDto): Promise<SendNotificationResponseDto> {
    return this.executeResilient(async () => {
      const response = await fetch(this.notificationUrl, {
        method: 'POST',
        headers: this.headerContext.getOutgoingHeaders(),
        body: JSON.stringify(dto),
      });

      return this.handleResponse(response);
    });
  }
}
