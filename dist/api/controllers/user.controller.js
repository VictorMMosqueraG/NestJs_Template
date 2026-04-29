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
exports.UserController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const cqrs_1 = require("@nestjs/cqrs");
const create_user_command_js_1 = require("../../application/features/users/create-user/commands/create-user.command.js");
const create_user_dto_js_1 = require("../../application/features/users/create-user/dtos/create-user.dto.js");
const get_user_query_js_1 = require("../../application/features/users/get-user/queries/get-user.query.js");
const get_users_query_js_1 = require("../../application/features/users/get-users/queries/get-users.query.js");
const get_users_dto_js_1 = require("../../application/features/users/get-users/dtos/get-users.dto.js");
const update_user_command_js_1 = require("../../application/features/users/update-user/commands/update-user.command.js");
const update_user_dto_js_1 = require("../../application/features/users/update-user/dtos/update-user.dto.js");
const delete_user_command_js_1 = require("../../application/features/users/delete-user/commands/delete-user.command.js");
const result_dto_js_1 = require("../../core/shared/dtos/result.dto.js");
const message_js_1 = require("../../core/shared/messages/message.js");
let UserController = class UserController {
    commandBus;
    queryBus;
    constructor(commandBus, queryBus) {
        this.commandBus = commandBus;
        this.queryBus = queryBus;
    }
    async create(dto) {
        const user = await this.commandBus.execute(new create_user_command_js_1.CreateUserCommand(dto));
        return result_dto_js_1.ResultDataDto.success(user);
    }
    async findAll(dto) {
        return this.queryBus.execute(new get_users_query_js_1.GetUsersQuery(dto));
    }
    async findById(id) {
        const user = await this.queryBus.execute(new get_user_query_js_1.GetUserQuery(id));
        return result_dto_js_1.ResultDataDto.success(user);
    }
    async update(id, dto) {
        const user = await this.commandBus.execute(new update_user_command_js_1.UpdateUserCommand(id, dto));
        return result_dto_js_1.ResultDataDto.success(user);
    }
    async delete(id) {
        await this.commandBus.execute(new delete_user_command_js_1.DeleteUserCommand(id));
        return result_dto_js_1.ResultDto.success(message_js_1.Message.deletedSuccessfully('User'));
    }
};
exports.UserController = UserController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_js_1.CreateUserDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_users_dto_js_1.GetUsersQueryDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "findById", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_dto_js_1.UpdateUserDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    openapi.ApiResponse({ status: 200, type: require("../../core/shared/dtos/result.dto").ResultDto }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "delete", null);
exports.UserController = UserController = __decorate([
    (0, swagger_1.ApiTags)('Users'),
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [cqrs_1.CommandBus,
        cqrs_1.QueryBus])
], UserController);
//# sourceMappingURL=user.controller.js.map