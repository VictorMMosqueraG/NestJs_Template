"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundHandler = void 0;
const message_js_1 = require("../../../core/shared/messages/message.js");
class NotFoundHandler {
    handle(exception, response) {
        response.status(exception.statusCode).json({
            type: message_js_1.Message.NotFoundType,
            title: message_js_1.Message.NotFoundTitle,
            detail: exception.message,
        });
    }
}
exports.NotFoundHandler = NotFoundHandler;
//# sourceMappingURL=not-found.handler.js.map