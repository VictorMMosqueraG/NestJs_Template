"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundException = void 0;
const common_1 = require("@nestjs/common");
const domain_exception_js_1 = require("./domain.exception.js");
class NotFoundException extends domain_exception_js_1.DomainException {
    constructor(entity, id) {
        super(`${entity} with id "${id}" not found`, common_1.HttpStatus.NOT_FOUND);
    }
}
exports.NotFoundException = NotFoundException;
//# sourceMappingURL=not-found.exception.js.map