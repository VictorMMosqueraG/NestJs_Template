import { Logger } from '@nestjs/common';
import { type ConfigService } from '@nestjs/config';
import { BrokenCircuitError } from 'cockatiel';
import { ResiliencePipeline } from '../resilience/resilience-pipeline.js';
import { WrapperException } from '../../core/exceptions/wrapper.exception.js';
import { CircuitBreakerException } from '../../core/exceptions/circuit-breaker.exception.js';

export abstract class BaseWrapper {
  protected readonly logger: Logger;
  private readonly pipeline: ResiliencePipeline;

  constructor(
    protected readonly name: string,
    configService: ConfigService,
  ) {
    this.logger = new Logger(name);

    this.pipeline = new ResiliencePipeline({
      name,
      circuitBreaker: {
        failureThreshold: configService.get<number>('CB_FAIL_COUNT', 3),
        recoveryTimeout: configService.get<number>('CB_FAIL_TIME', 30) * 1_000,
      },
      retry: {
        count: configService.get<number>('CB_RETRY_COUNT', 3),
        delay: configService.get<number>('CB_RETRY_TIME', 2) * 1_000,
      },
      timeout: configService.get<number>('CB_TIMEOUT', 5000),
      callbacks: {
        onCircuitBreak: () =>
          this.logger.error('Circuit breaker abierto — servicio caído'),
        onCircuitReset: () =>
          this.logger.log('Circuit breaker reseteado — servicio saludable'),
        onHalfOpen: () =>
          this.logger.log('Circuit breaker half-open — probando servicio'),
      },
    });
  }

  protected async executeResilient<T>(action: () => Promise<T>): Promise<T> {
    const start = Date.now();
    this.logger.log('Calling external service');

    return this.pipeline.execute(action)
      .then((result) => {
        this.logger.log(`External service responded — ${Date.now() - start}ms`);
        return result;
      })
      .catch((error) => {
        this.logger.warn(`External service failed — ${Date.now() - start}ms`);
        throw error instanceof BrokenCircuitError
          ? new CircuitBreakerException(this.name)
          : error;
      });
  }

  protected async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error = await response.text();
      this.logger.warn(`${this.name} responded ${response.status}: ${error}`);
      throw new WrapperException(error, this.name, response.status);
    }

    return response.json();
  }
}
