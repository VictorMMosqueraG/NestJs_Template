import { Model, type HydratedDocument } from 'mongoose';
import { type BaseRepositoryPort, type FindPaginatedOptions, type PaginatedResult } from '../../../../core/repositories/base.repository.port.js';
export declare abstract class BaseMongoRepository<TDomain, TDocument extends HydratedDocument<unknown>> implements BaseRepositoryPort<TDomain> {
    protected readonly model: Model<TDocument>;
    protected readonly toDomain: (doc: TDocument) => TDomain;
    constructor(model: Model<TDocument>, toDomain: (doc: TDocument) => TDomain);
    create(data: Partial<TDomain>): Promise<TDomain>;
    findById(id: string): Promise<TDomain | null>;
    findPaginated(options: FindPaginatedOptions): Promise<PaginatedResult<TDomain>>;
    update(id: string, data: Partial<TDomain>): Promise<TDomain | null>;
    delete(id: string): Promise<boolean>;
}
