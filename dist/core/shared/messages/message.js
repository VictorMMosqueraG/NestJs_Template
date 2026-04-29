"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Message = void 0;
class Message {
    static ExternalServiceError = 'Error en servicio externo';
    static NotFoundType = 'NotFound';
    static NotFoundTitle = 'Resource not found';
    static BadRequestType = 'BadRequest';
    static BadRequestTitle = 'Bad request';
    static ConflictType = 'Conflict';
    static ConflictTitle = 'Conflict';
    static InternalServerErrorType = 'InternalServerError';
    static InternalServerErrorTitle = 'Internal server error';
    static deletedSuccessfully(entity) {
        return `${entity} deleted successfully`;
    }
    static notFoundById(entity, id) {
        return `${entity} with id "${id}" not found`;
    }
    static alreadyExists(entity, data) {
        return `${entity} ${data} already exists`;
    }
}
exports.Message = Message;
//# sourceMappingURL=message.js.map