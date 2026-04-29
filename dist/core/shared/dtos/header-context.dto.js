"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HeaderContextDto = void 0;
const openapi = require("@nestjs/swagger");
class HeaderContextDto {
    branchId;
    static _OPENAPI_METADATA_FACTORY() {
        return { branchId: { required: false, type: () => String } };
    }
}
exports.HeaderContextDto = HeaderContextDto;
//# sourceMappingURL=header-context.dto.js.map