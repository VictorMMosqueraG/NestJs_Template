import { Message } from '../../../../src/core/shared/messages/message.js';

describe('Message', () => {
  it('should have exception constants', () => {
    expect(Message.ExternalServiceError).toBe('Error en servicio externo');
    expect(Message.NotFoundType).toBe('NotFound');
    expect(Message.NotFoundTitle).toBe('Resource not found');
    expect(Message.BadRequestType).toBe('BadRequest');
    expect(Message.BadRequestTitle).toBe('Bad request');
    expect(Message.ConflictType).toBe('Conflict');
    expect(Message.ConflictTitle).toBe('Conflict');
    expect(Message.InternalServerErrorType).toBe('InternalServerError');
    expect(Message.InternalServerErrorTitle).toBe('Internal server error');
  });

  it('should generate deletedSuccessfully', () => {
    expect(Message.deletedSuccessfully('User')).toBe('User deleted successfully');
  });

  it('should generate notFoundById', () => {
    expect(Message.notFoundById('User', '123')).toBe('User with id "123" not found');
  });

  it('should generate alreadyExists', () => {
    expect(Message.alreadyExists('User', 'john@test.com')).toBe('User john@test.com already exists');
  });
});
