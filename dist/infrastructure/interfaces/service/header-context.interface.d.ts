import { type HeaderContextDto } from '../../../core/shared/dtos/header-context.dto.js';
export declare const HEADER_CONTEXT_SERVICE: unique symbol;
export interface HeaderContextServicePort {
    getCurrentContext(): HeaderContextDto | null;
    getOutgoingHeaders(): Record<string, string>;
}
