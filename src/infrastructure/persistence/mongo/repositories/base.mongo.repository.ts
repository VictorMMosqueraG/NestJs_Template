import { Logger } from '@nestjs/common';
import { Model, type SortOrder, type HydratedDocument } from 'mongoose';
import {
  type BaseRepositoryPort,
  type FindPaginatedOptions,
  type PaginatedResult,
} from '../../../../core/repositories/base.repository.port.js';

export abstract class BaseMongoRepository<TDomain, TDocument extends HydratedDocument<unknown>>
  implements BaseRepositoryPort<TDomain>
{
  private readonly logger: Logger;

  constructor(
    protected readonly model: Model<TDocument>,
    protected readonly toDomain: (doc: TDocument) => TDomain,
  ) {
    this.logger = new Logger(`Repository:${model.modelName}`);
  }

  async create(data: Partial<TDomain>): Promise<TDomain> {
    this.logger.log('Creating record');
    const doc = new this.model(data);
    await doc.save();
    this.logger.log(`Record created — id=${doc._id}`);
    return this.toDomain(doc);
  }

  async findById(id: string): Promise<TDomain | null> {
    this.logger.log(`Finding record — id=${id}`);
    const doc = await this.model.findById(id).exec();
    return doc ? this.toDomain(doc) : null;
  }

  async findPaginated(options: FindPaginatedOptions): Promise<PaginatedResult<TDomain>> {
    const { page, pageSize, sort, order, filters } = options;
    const skip = (page - 1) * pageSize;

    this.logger.log(`Finding paginated — page=${page} pageSize=${pageSize}`);

    const filter: Record<string, unknown> = {};
    if (filters) {
      for (const [key, value] of Object.entries(filters)) {
        if (value !== undefined && value !== '') {
          filter[key] = { $regex: value, $options: 'i' };
        }
      }
    }

    const sortOption: Record<string, SortOrder> = {};
    if (sort) {
      sortOption[sort] = order === 'desc' ? -1 : 1;
    }

    const [docs, total] = await Promise.all([
      this.model
        .find(filter)
        .sort(sortOption)
        .skip(skip)
        .limit(pageSize)
        .exec(),
      this.model.countDocuments(filter).exec(),
    ]);

    this.logger.log(`Paginated query — total=${total} returned=${docs.length}`);

    return {
      results: docs.map((doc) => this.toDomain(doc)),
      total,
    };
  }

  async update(id: string, data: Partial<TDomain>): Promise<TDomain | null> {
    this.logger.log(`Updating record — id=${id}`);
    const doc = await this.model
      .findByIdAndUpdate(id, data as Record<string, unknown>, { new: true })
      .exec();
    return doc ? this.toDomain(doc as unknown as TDocument) : null;
  }

  async delete(id: string): Promise<boolean> {
    this.logger.log(`Deleting record — id=${id}`);
    const result = await this.model.findByIdAndDelete(id).exec();
    return !!result;
  }
}
