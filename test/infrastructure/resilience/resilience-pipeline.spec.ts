import { ResiliencePipeline } from '../../../src/infrastructure/resilience/resilience-pipeline.js';
import { BrokenCircuitError } from 'cockatiel';

describe('ResiliencePipeline', () => {
  const baseConfig = {
    name: 'Test',
    retry: { count: 0 },
    timeout: 0,
  };

  describe('ejecucion normal', () => {
    it('should resolve on successful call', async () => {
      const pipeline = new ResiliencePipeline(baseConfig);

      const result = await pipeline.execute(() => Promise.resolve('ok'));

      expect(result).toBe('ok');
      expect(pipeline.getState()).toBe('Closed');
    });

    it('should propagate action errors when circuit is closed', async () => {
      const pipeline = new ResiliencePipeline(baseConfig);

      await expect(
        pipeline.execute(() => Promise.reject(new Error('service error'))),
      ).rejects.toThrow('service error');
    });
  });

  describe('retry', () => {
    it('should retry transient failures and succeed', async () => {
      const pipeline = new ResiliencePipeline({
        ...baseConfig,
        retry: { count: 2, delay: 1 },
      });

      let calls = 0;
      const result = await pipeline.execute(() => {
        calls++;
        if (calls <= 1) return Promise.reject(new Error('transient'));
        return Promise.resolve('recovered');
      });

      expect(result).toBe('recovered');
      expect(calls).toBe(2);
    });
  });

  describe('circuit breaker', () => {
    it('should open circuit after reaching failure threshold', async () => {
      const pipeline = new ResiliencePipeline({
        ...baseConfig,
        circuitBreaker: { failureThreshold: 2, recoveryTimeout: 60_000 },
      });

      const failing = () => Promise.reject(new Error('down'));

      await expect(pipeline.execute(failing)).rejects.toThrow('down');
      await expect(pipeline.execute(failing)).rejects.toThrow('down');

      expect(pipeline.isOpen()).toBe(true);
      expect(pipeline.getState()).toBe('Open');
    });

    it('should throw BrokenCircuitError when circuit is open', async () => {
      const pipeline = new ResiliencePipeline({
        ...baseConfig,
        circuitBreaker: { failureThreshold: 2, recoveryTimeout: 60_000 },
      });

      const failing = () => Promise.reject(new Error('down'));

      await expect(pipeline.execute(failing)).rejects.toThrow('down');
      await expect(pipeline.execute(failing)).rejects.toThrow('down');

      await expect(pipeline.execute(failing)).rejects.toThrow(BrokenCircuitError);
    });

    it('should fire onCircuitBreak callback when circuit opens', async () => {
      let breakFired = false;

      const pipeline = new ResiliencePipeline({
        ...baseConfig,
        circuitBreaker: { failureThreshold: 1, recoveryTimeout: 60_000 },
        callbacks: {
          onCircuitBreak: () => { breakFired = true; },
        },
      });

      await expect(
        pipeline.execute(() => Promise.reject(new Error('fail'))),
      ).rejects.toThrow('fail');

      expect(breakFired).toBe(true);
      expect(pipeline.isOpen()).toBe(true);
    });
  });
});
