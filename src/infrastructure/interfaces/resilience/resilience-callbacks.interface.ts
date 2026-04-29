export interface ResilienceCallbacks {
  onCircuitBreak?: () => void;
  onCircuitReset?: () => void;
  onHalfOpen?: () => void;
}
