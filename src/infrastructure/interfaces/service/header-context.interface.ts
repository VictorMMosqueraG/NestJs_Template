import { type HeaderContextDto } from '../../../core/shared/dtos/header-context.dto.js';

export const HEADER_CONTEXT_SERVICE = Symbol('HEADER_CONTEXT_SERVICE');

export interface HeaderContextServicePort {
  getCurrentContext(): HeaderContextDto | null;
  getOutgoingHeaders(): Record<string, string>;
}
