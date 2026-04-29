import { SendNotificationHandler } from '../../../../../src/application/features/notifications/send-notification/commands/send-notification.handler.js';
import { SendNotificationCommand } from '../../../../../src/application/features/notifications/send-notification/commands/send-notification.command.js';
import { ResultDataDto } from '../../../../../src/core/shared/dtos/result.dto.js';

describe('SendNotificationHandler', () => {
  let handler: SendNotificationHandler;
  let mockService: any;

  beforeEach(() => {
    mockService = { send: jest.fn() };
    handler = new SendNotificationHandler(mockService);
  });

  it('should send and return wrapped result', async () => {
    const response = { externalId: 'abc-123' };
    mockService.send.mockResolvedValue(response);

    const dto = { recipient: 'john@test.com', message: 'Hello' } as any;
    const result = await handler.execute(new SendNotificationCommand(dto));

    expect(mockService.send).toHaveBeenCalledWith(dto);
    expect(result).toBeInstanceOf(ResultDataDto);
    expect(result.results).toBe(response);
  });
});
