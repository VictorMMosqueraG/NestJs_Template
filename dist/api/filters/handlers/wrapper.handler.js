"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WrapperHandler = void 0;
class WrapperHandler {
    handle(exception, response) {
        const wrapperException = exception;
        response.status(wrapperException.statusCode).json({
            title: wrapperException.title,
            source: wrapperException.source,
            message: wrapperException.message,
        });
    }
}
exports.WrapperHandler = WrapperHandler;
//# sourceMappingURL=wrapper.handler.js.map