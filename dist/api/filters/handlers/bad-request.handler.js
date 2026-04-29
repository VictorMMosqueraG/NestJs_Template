"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BadRequestHandler = void 0;
const message_js_1 = require("../../../core/shared/messages/message.js");
class BadRequestHandler {
    handle(exception, response) {
        response.status(exception.statusCode).json({
            type: message_js_1.Message.BadRequestType,
            title: message_js_1.Message.BadRequestTitle,
            detail: exception.message,
        });
    }
}
exports.BadRequestHandler = BadRequestHandler;
//# sourceMappingURL=bad-request.handler.js.map