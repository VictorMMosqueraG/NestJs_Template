"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseMongoRepository = void 0;
class BaseMongoRepository {
    model;
    toDomain;
    constructor(model, toDomain) {
        this.model = model;
        this.toDomain = toDomain;
    }
    async create(data) {
        const doc = new this.model(data);
        await doc.save();
        return this.toDomain(doc);
    }
    async findById(id) {
        const doc = await this.model.findById(id).exec();
        return doc ? this.toDomain(doc) : null;
    }
    async findPaginated(options) {
        const { page, pageSize, sort, order, filters } = options;
        const skip = (page - 1) * pageSize;
        const filter = {};
        if (filters) {
            for (const [key, value] of Object.entries(filters)) {
                if (value !== undefined && value !== '') {
                    filter[key] = { $regex: value, $options: 'i' };
                }
            }
        }
        const sortOption = {};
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
        return {
            results: docs.map((doc) => this.toDomain(doc)),
            total,
        };
    }
    async update(id, data) {
        const doc = await this.model
            .findByIdAndUpdate(id, data, { new: true })
            .exec();
        return doc ? this.toDomain(doc) : null;
    }
    async delete(id) {
        const result = await this.model.findByIdAndDelete(id).exec();
        return !!result;
    }
}
exports.BaseMongoRepository = BaseMongoRepository;
//# sourceMappingURL=base.mongo.repository.js.map