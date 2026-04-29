"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserMongoRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_js_1 = require("../schemas/user.schema.js");
const user_mapper_js_1 = require("../mappers/user.mapper.js");
const base_mongo_repository_js_1 = require("./base.mongo.repository.js");
let UserMongoRepository = class UserMongoRepository extends base_mongo_repository_js_1.BaseMongoRepository {
    constructor(model) {
        super(model, user_mapper_js_1.UserMapper.toDomain);
    }
};
exports.UserMongoRepository = UserMongoRepository;
exports.UserMongoRepository = UserMongoRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_js_1.UserModel.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], UserMongoRepository);
//# sourceMappingURL=user.mongo.repository.js.map