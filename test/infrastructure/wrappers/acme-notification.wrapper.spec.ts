import { AcmeNotificationWrapper } from '../../../src/infrastructure/wrappers/acme-notification.wrapper.js';
import { WrapperException } from '../../../src/core/exceptions/wrapper.exception.js';
import { CircuitBreakerException } from '../../../src/core/exceptions/circuit-breaker.exception.js';

describe('AcmeNotificationWrapper', () => {
  let wrapper: AcmeNotificationWrapper;
  let mockHeaderContext: any;

  const configValues: Record<string, unknown> = {
    ACME_NOTIFICATION_URL: 'https://api.acme.com/notify',
    CB_FAIL_COUNT: 3,
    CB_FAIL_TIME: 30,
    CB_RETRY_COUNT: 0,
    CB_RETRY_TIME: 0,
    CB_TIMEOUT: 0,
  };

  const mockConfig = {
    get: jest.fn((key: string, defaultValue?: unknown) =>
      configValues[key] ?? defaultValue,
    ),
  };

  beforeEach(() => {
    mockHeaderContext = {
      getOutgoingHeaders: jest.fn().mockReturnValue({ 'content-type': 'application/json' }),
      getCurrentContext: jest.fn().mockReturnValue(null),
    };
    wrapper = new AcmeNotificationWrapper(mockConfig as any, mockHeaderContext);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const dto = { recipient: 'a@b.com', message: 'hi' } as any;

  describe('wrapper funciona correctamente', () => {
    it('should return response on successful call', async () => {
      const data = { externalId: 'abc-123' };
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(data),
      });

      const result = await wrapper.send(dto);

      expect(result).toEqual(data);
      expect(fetch).toHaveBeenCalledWith(
        'https://api.acme.com/notify',
        expect.objectContaining({ method: 'POST' }),
      );
    });

    it('should propagate headers from headerContext', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({}),
      });

      await wrapper.send(dto);

      expect(mockHeaderContext.getOutgoingHeaders).toHaveBeenCalled();
      expect(fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          headers: { 'content-type': 'application/json' },
        }),
      );
    });

    it('should throw WrapperException when service responds with error', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status: 400,
        text: () => Promise.resolve('Bad Request'),
      });

      await expect(wrapper.send(dto)).rejects.toThrow(WrapperException);
    });
  });

  describe('circuit breaker se activa', () => {
    it('should throw CircuitBreakerException after reaching failure threshold', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status: 500,
        text: () => Promise.resolve('Internal Server Error'),
      });

      // 3 fallos consecutivos → circuito se abre
      for (let i = 0; i < 3; i++) {
        await expect(wrapper.send(dto)).rejects.toThrow(WrapperException);
      }

      // Siguiente llamada → circuito abierto, ni intenta fetch
      await expect(wrapper.send(dto)).rejects.toThrow(CircuitBreakerException);
      expect(fetch).toHaveBeenCalledTimes(3);
    });

    it('should include service name in CircuitBreakerException', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status: 500,
        text: () => Promise.resolve('Error'),
      });

      for (let i = 0; i < 3; i++) {
        await expect(wrapper.send(dto)).rejects.toThrow(WrapperException);
      }

      await expect(wrapper.send(dto)).rejects.toThrow(
        'Service "AcmeNotification" is temporarily unavailable',
      );
    });
  });
});
