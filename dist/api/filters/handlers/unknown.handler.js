"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnknownHandler = void 0;
const common_1 = require("@nestjs/common");
const message_js_1 = require("../../../core/shared/messages/message.js");
class UnknownHandler {
    handle(exception, response) {
        response.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({
            type: message_js_1.Message.InternalServerErrorType,
            title: message_js_1.Message.InternalServerErrorTitle,
            detail: exception.message,
        });
    }
}
exports.UnknownHandler = UnknownHandler;
//# sourceMappingURL=unknown.handler.js.map