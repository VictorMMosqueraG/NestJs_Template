import { type ResilienceCallbacks } from './resilience-callbacks.interface.js';

export interface ResilienceOptions {
  name: string;
  circuitBreaker?: {
    failureThreshold?: number;
    recoveryTimeout?: number;
  };
  retry?: {
    count?: number;
    delay?: number;
  };
  timeout?: number;
  callbacks?: ResilienceCallbacks;
}
