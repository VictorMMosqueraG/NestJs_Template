export class Message {
  static readonly ExternalServiceError = 'Error en servicio externo';

  static readonly NotFoundType = 'NotFound';
  static readonly NotFoundTitle = 'Resource not found';

  static readonly BadRequestType = 'BadRequest';
  static readonly BadRequestTitle = 'Bad request';

  static readonly ConflictType = 'Conflict';
  static readonly ConflictTitle = 'Conflict';

  static readonly ServiceUnavailableType = 'ServiceUnavailable';
  static readonly ServiceUnavailableTitle = 'Service unavailable';

  static readonly InternalServerErrorType = 'InternalServerError';
  static readonly InternalServerErrorTitle = 'Internal server error';

  static deletedSuccessfully(entity: string): string {
    return `${entity} deleted successfully`;
  }

  static deactivatedSuccessfully(entity: string): string {
    return `${entity} deactivated successfully`;
  }

  static notFoundById(entity: string, id: string): string {
    return `${entity} with id "${id}" not found`;
  }

  static alreadyExists(entity: string, data: string): string {
    return `${entity} ${data} already exists`;
  }
}
