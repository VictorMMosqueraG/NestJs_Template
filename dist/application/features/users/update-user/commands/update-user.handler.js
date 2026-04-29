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
exports.UpdateUserHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const common_1 = require("@nestjs/common");
const update_user_command_js_1 = require("./update-user.command.js");
const user_repository_port_js_1 = require("../../../../../core/repositories/user.repository.port.js");
const not_found_exception_js_1 = require("../../../../../core/exceptions/not-found.exception.js");
const object_utils_js_1 = require("../../../../../core/shared/utils/object.utils.js");
let UpdateUserHandler = class UpdateUserHandler {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute(command) {
        const data = (0, object_utils_js_1.stripUndefined)(command.dto);
        const user = await this.userRepository.update(command.id, data);
        if (!user) {
            throw new not_found_exception_js_1.NotFoundException('User', command.id);
        }
        return user;
    }
};
exports.UpdateUserHandler = UpdateUserHandler;
exports.UpdateUserHandler = UpdateUserHandler = __decorate([
    (0, cqrs_1.CommandHandler)(update_user_command_js_1.UpdateUserCommand),
    __param(0, (0, common_1.Inject)(user_repository_port_js_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], UpdateUserHandler);
//# sourceMappingURL=update-user.handler.js.map