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
exports.GetUsersHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const common_1 = require("@nestjs/common");
const get_users_query_js_1 = require("./get-users.query.js");
const user_repository_port_js_1 = require("../../../../../core/repositories/user.repository.port.js");
const paginated_result_dto_js_1 = require("../../../../../core/shared/dtos/paginated-result.dto.js");
const object_utils_js_1 = require("../../../../../core/shared/utils/object.utils.js");
let GetUsersHandler = class GetUsersHandler {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(query) {
        const { page, page_size, sort, order } = query.dto;
        const filters = (0, object_utils_js_1.extractFilters)(query.dto);
        const { results, total } = await this.userRepository.findPaginated({
            page,
            pageSize: page_size,
            sort,
            order,
            filters,
        });
        return paginated_result_dto_js_1.PaginatedResultDto.success(total, page, page_size, results);
    }
};
exports.GetUsersHandler = GetUsersHandler;
exports.GetUsersHandler = GetUsersHandler = __decorate([
    (0, cqrs_1.QueryHandler)(get_users_query_js_1.GetUsersQuery),
    __param(0, (0, common_1.Inject)(user_repository_port_js_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], GetUsersHandler);
//# sourceMappingURL=get-users.handler.js.map