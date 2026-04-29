import { HttpStatus } from '@nestjs/common';
import { DomainException } from '../../../src/core/exceptions/domain.exception.js';
import { NotFoundException } from '../../../src/core/exceptions/not-found.exception.js';
import { BadRequestException } from '../../../src/core/exceptions/bad-request.exception.js';
import { ConflictException } from '../../../src/core/exceptions/conflict.exception.js';
import { WrapperException } from '../../../src/core/exceptions/wrapper.exception.js';
import { Message } from '../../../src/core/shared/messages/message.js';

describe('DomainException', () => {
  it('should create with message and status', () => {
    const ex = new DomainException('error', HttpStatus.BAD_REQUEST);
    expect(ex.message).toBe('error');
    expect(ex.statusCode).toBe(HttpStatus.BAD_REQUEST);
    expect(ex).toBeInstanceOf(Error);
  });
});

describe('NotFoundException', () => {
  it('should set 404 and formatted message', () => {
    const ex = new NotFoundException('User', '123');
    expect(ex.message).toBe('User with id "123" not found');
    expect(ex.statusCode).toBe(HttpStatus.NOT_FOUND);
  });
});

describe('BadRequestException', () => {
  it('should set 400', () => {
    const ex = new BadRequestException('Invalid');
    expect(ex.statusCode).toBe(HttpStatus.BAD_REQUEST);
  });
});

describe('ConflictException', () => {
  it('should set 409', () => {
    const ex = new ConflictException('Conflict');
    expect(ex.statusCode).toBe(HttpStatus.CONFLICT);
  });
});

describe('WrapperException', () => {
  it('should set source, title and propagate status', () => {
    const ex = new WrapperException('External error', 'Acme', HttpStatus.BAD_GATEWAY);
    expect(ex.source).toBe('Acme');
    expect(ex.title).toBe(Message.ExternalServiceError);
    expect(ex.statusCode).toBe(HttpStatus.BAD_GATEWAY);
  });

  it('should propagate 400 from external', () => {
    const ex = new WrapperException('Bad input', 'Acme', HttpStatus.BAD_REQUEST);
    expect(ex.statusCode).toBe(HttpStatus.BAD_REQUEST);
  });
});
