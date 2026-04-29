"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConflictHandler = void 0;
const message_js_1 = require("../../../core/shared/messages/message.js");
class ConflictHandler {
    handle(exception, response) {
        response.status(exception.statusCode).json({
            type: message_js_1.Message.ConflictType,
            title: message_js_1.Message.ConflictTitle,
            detail: exception.message,
        });
    }
}
exports.ConflictHandler = ConflictHandler;
//# sourceMappingURL=conflict.handler.js.map