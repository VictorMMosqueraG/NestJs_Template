"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const infrastructure_module_js_1 = require("../infrastructure/infrastructure.module.js");
const create_user_handler_js_1 = require("./features/users/create-user/commands/create-user.handler.js");
const get_user_handler_js_1 = require("./features/users/get-user/queries/get-user.handler.js");
const get_users_handler_js_1 = require("./features/users/get-users/queries/get-users.handler.js");
const update_user_handler_js_1 = require("./features/users/update-user/commands/update-user.handler.js");
const delete_user_handler_js_1 = require("./features/users/delete-user/commands/delete-user.handler.js");
const send_notification_handler_js_1 = require("./features/notifications/send-notification/commands/send-notification.handler.js");
const CommandHandlers = [create_user_handler_js_1.CreateUserHandler, update_user_handler_js_1.UpdateUserHandler, delete_user_handler_js_1.DeleteUserHandler, send_notification_handler_js_1.SendNotificationHandler];
const QueryHandlers = [get_user_handler_js_1.GetUserHandler, get_users_handler_js_1.GetUsersHandler];
let ApplicationModule = class ApplicationModule {
};
exports.ApplicationModule = ApplicationModule;
exports.ApplicationModule = ApplicationModule = __decorate([
    (0, common_1.Module)({
        imports: [cqrs_1.CqrsModule, infrastructure_module_js_1.InfrastructureModule],
        providers: [...CommandHandlers, ...QueryHandlers],
        exports: [cqrs_1.CqrsModule],
    })
], ApplicationModule);
//# sourceMappingURL=application.module.js.map