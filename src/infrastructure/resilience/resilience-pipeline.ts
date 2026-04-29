import { Logger } from '@nestjs/common';
import {
  circuitBreaker,
  retry,
  timeout,
  wrap,
  handleAll,
  ConsecutiveBreaker,
  ExponentialBackoff,
  TimeoutStrategy,
  CircuitState,
  type CircuitBreakerPolicy,
  type IPolicy,
} from 'cockatiel';
import { type ResilienceOptions } from '../interfaces/resilience/resilience-options.interface.js';

export class ResiliencePipeline {
  private readonly name: string;
  private readonly logger: Logger;
  private readonly cb: CircuitBreakerPolicy;
  private readonly policy: IPolicy;

  constructor(options: ResilienceOptions) {
    this.name = options.name;
    this.logger = new Logger(`Resilience:${this.name}`);

    const timeoutPolicy = timeout(
      options.timeout ?? 5_000,
      TimeoutStrategy.Aggressive,
    );

    const retryPolicy = retry(handleAll, {
      maxAttempts: options.retry?.count ?? 3,
      backoff: new ExponentialBackoff({
        initialDelay: options.retry?.delay ?? 2_000,
      }),
    });

    this.cb = circuitBreaker(handleAll, {
      halfOpenAfter: options.circuitBreaker?.recoveryTimeout ?? 30_000,
      breaker: new ConsecutiveBreaker(
        options.circuitBreaker?.failureThreshold ?? 3,
      ),
    });

    this.registerCallbacks(options);

    this.policy = wrap(this.cb, retryPolicy, timeoutPolicy);
  }

  async execute<T>(action: () => Promise<T>): Promise<T> {
    return this.policy.execute(() => action());
  }

  getState(): string {
    return CircuitState[this.cb.state];
  }

  isOpen(): boolean {
    return this.cb.state === CircuitState.Open;
  }

  private registerCallbacks(options: ResilienceOptions): void {
    this.cb.onBreak(() => {
      options.callbacks?.onCircuitBreak?.();
      this.logger.error('Circuit breaker OPEN');
    });

    this.cb.onReset(() => {
      options.callbacks?.onCircuitReset?.();
      this.logger.log('Circuit breaker CLOSED — servicio recuperado');
    });

    this.cb.onHalfOpen(() => {
      options.callbacks?.onHalfOpen?.();
      this.logger.log('Circuit breaker HALF_OPEN — probando servicio');
    });
  }
}
