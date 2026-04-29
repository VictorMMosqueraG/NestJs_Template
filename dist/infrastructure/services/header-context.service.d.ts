import { type Request } from 'express';
import { type HeaderContextServicePort } from '../interfaces/service/header-context.interface.js';
import { HeaderContextDto } from '../../core/shared/dtos/header-context.dto.js';
export declare class HeaderContextService implements HeaderContextServicePort {
    private readonly request;
    constructor(request: Request);
    getCurrentContext(): HeaderContextDto | null;
    getOutgoingHeaders(): Record<string, string>;
}
