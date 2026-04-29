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
exports.SendNotificationHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const common_1 = require("@nestjs/common");
const send_notification_command_js_1 = require("./send-notification.command.js");
const notification_interface_js_1 = require("../../../../interfaces/wrapper/notification.interface.js");
const result_dto_js_1 = require("../../../../../core/shared/dtos/result.dto.js");
let SendNotificationHandler = class SendNotificationHandler {
    notificationService;
    constructor(notificationService) {
        this.notificationService = notificationService;
    }
    async execute(command) {
        const result = await this.notificationService.send(command.dto);
        return result_dto_js_1.ResultDataDto.success(result);
    }
};
exports.SendNotificationHandler = SendNotificationHandler;
exports.SendNotificationHandler = SendNotificationHandler = __decorate([
    (0, cqrs_1.CommandHandler)(send_notification_command_js_1.SendNotificationCommand),
    __param(0, (0, common_1.Inject)(notification_interface_js_1.NOTIFICATION_SERVICE)),
    __metadata("design:paramtypes", [Object])
], SendNotificationHandler);
//# sourceMappingURL=send-notification.handler.js.map