"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const openapi = require("@nestjs/swagger");
class User {
    id;
    name;
    email;
    createdAt;
    updatedAt;
    constructor(id, name, email, createdAt, updatedAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.User = User;
//# sourceMappingURL=user.entity.js.map