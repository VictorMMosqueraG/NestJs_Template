"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfrastructureModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const user_schema_js_1 = require("./persistence/mongo/schemas/user.schema.js");
const user_mongo_repository_js_1 = require("./persistence/mongo/repositories/user.mongo.repository.js");
const user_repository_port_js_1 = require("../core/repositories/user.repository.port.js");
const notification_interface_js_1 = require("../application/interfaces/wrapper/notification.interface.js");
const acme_notification_wrapper_js_1 = require("./wrappers/acme-notification.wrapper.js");
const header_context_interface_js_1 = require("./interfaces/service/header-context.interface.js");
const header_context_service_js_1 = require("./services/header-context.service.js");
let InfrastructureModule = class InfrastructureModule {
};
exports.InfrastructureModule = InfrastructureModule;
exports.InfrastructureModule = InfrastructureModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: user_schema_js_1.UserModel.name, schema: user_schema_js_1.UserSchema }]),
        ],
        providers: [
            {
                provide: user_repository_port_js_1.USER_REPOSITORY,
                useClass: user_mongo_repository_js_1.UserMongoRepository,
            },
            {
                provide: notification_interface_js_1.NOTIFICATION_SERVICE,
                useClass: acme_notification_wrapper_js_1.AcmeNotificationWrapper,
            },
            {
                provide: header_context_interface_js_1.HEADER_CONTEXT_SERVICE,
                useClass: header_context_service_js_1.HeaderContextService,
            },
        ],
        exports: [user_repository_port_js_1.USER_REPOSITORY, notification_interface_js_1.NOTIFICATION_SERVICE, header_context_interface_js_1.HEADER_CONTEXT_SERVICE],
    })
], InfrastructureModule);
//# sourceMappingURL=infrastructure.module.js.map