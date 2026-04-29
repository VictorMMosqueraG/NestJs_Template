"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendNotificationResponseDto = void 0;
const openapi = require("@nestjs/swagger");
class SendNotificationResponseDto {
    externalId;
    constructor(externalId) {
        this.externalId = externalId;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { externalId: { required: true, type: () => String } };
    }
}
exports.SendNotificationResponseDto = SendNotificationResponseDto;
//# sourceMappingURL=send-notification-response.dto.js.map