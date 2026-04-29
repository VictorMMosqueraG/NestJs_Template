import { DomainException } from './domain.exception.js';
export declare class NotFoundException extends DomainException {
    constructor(entity: string, id: string);
}
