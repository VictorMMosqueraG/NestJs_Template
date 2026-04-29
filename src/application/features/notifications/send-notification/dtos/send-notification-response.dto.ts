export class SendNotificationResponseDto {
  readonly externalId: string;

  constructor(externalId: string) {
    this.externalId = externalId;
  }
}
