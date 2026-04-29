"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WrapperException = void 0;
const domain_exception_js_1 = require("./domain.exception.js");
const message_js_1 = require("../shared/messages/message.js");
class WrapperException extends domain_exception_js_1.DomainException {
    source;
    title;
    constructor(message, source, statusCode) {
        super(message, statusCode);
        this.source = source;
        this.title = message_js_1.Message.ExternalServiceError;
    }
}
exports.WrapperException = WrapperException;
//# sourceMappingURL=wrapper.exception.js.map