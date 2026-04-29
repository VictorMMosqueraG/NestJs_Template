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
exports.GetUserHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const common_1 = require("@nestjs/common");
const get_user_query_js_1 = require("./get-user.query.js");
const user_repository_port_js_1 = require("../../../../../core/repositories/user.repository.port.js");
const not_found_exception_js_1 = require("../../../../../core/exceptions/not-found.exception.js");
let GetUserHandler = class GetUserHandler {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(query) {
        const user = await this.userRepository.findById(query.id);
        if (!user) {
            throw new not_found_exception_js_1.NotFoundException('User', query.id);
        }
        return user;
    }
};
exports.GetUserHandler = GetUserHandler;
exports.GetUserHandler = GetUserHandler = __decorate([
    (0, cqrs_1.QueryHandler)(get_user_query_js_1.GetUserQuery),
    __param(0, (0, common_1.Inject)(user_repository_port_js_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], GetUserHandler);
//# sourceMappingURL=get-user.handler.js.map