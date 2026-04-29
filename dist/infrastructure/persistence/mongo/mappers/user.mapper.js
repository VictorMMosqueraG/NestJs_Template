"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserMapper = void 0;
const user_entity_js_1 = require("../../../../core/entities/user.entity.js");
class UserMapper {
    static toDomain(doc) {
        return new user_entity_js_1.User(doc._id.toString(), doc.name, doc.email, doc.createdAt, doc.updatedAt);
    }
}
exports.UserMapper = UserMapper;
//# sourceMappingURL=user.mapper.js.map