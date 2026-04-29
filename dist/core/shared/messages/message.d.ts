export declare class Message {
    static readonly ExternalServiceError = "Error en servicio externo";
    static readonly NotFoundType = "NotFound";
    static readonly NotFoundTitle = "Resource not found";
    static readonly BadRequestType = "BadRequest";
    static readonly BadRequestTitle = "Bad request";
    static readonly ConflictType = "Conflict";
    static readonly ConflictTitle = "Conflict";
    static readonly InternalServerErrorType = "InternalServerError";
    static readonly InternalServerErrorTitle = "Internal server error";
    static deletedSuccessfully(entity: string): string;
    static notFoundById(entity: string, id: string): string;
    static alreadyExists(entity: string, data: string): string;
}
