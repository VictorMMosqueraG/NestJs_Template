import { HttpStatus } from '@nestjs/common';
import { DomainExceptionFilter } from '../../../src/api/filters/domain-exception.filter.js';
import { NotFoundException } from '../../../src/core/exceptions/not-found.exception.js';
import { BadRequestException } from '../../../src/core/exceptions/bad-request.exception.js';
import { ConflictException } from '../../../src/core/exceptions/conflict.exception.js';
import { WrapperException } from '../../../src/core/exceptions/wrapper.exception.js';
import { DomainException } from '../../../src/core/exceptions/domain.exception.js';
import { Message } from '../../../src/core/shared/messages/message.js';

describe('DomainExceptionFilter', () => {
  let filter: DomainExceptionFilter;
  let mockResponse: any;
  let mockHost: any;

  beforeEach(() => {
    filter = new DomainExceptionFilter();
    mockResponse = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const mockRequest = { method: 'GET', url: '/api/test' };
    mockHost = { switchToHttp: () => ({ getResponse: () => mockResponse, getRequest: () => mockRequest }) };
  });

  it('should handle NotFoundException', () => {
    filter.catch(new NotFoundException('User', '1'), mockHost as any);
    expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
    expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ type: Message.NotFoundType }));
  });

  it('should handle BadRequestException', () => {
    filter.catch(new BadRequestException('Invalid'), mockHost as any);
    expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
    expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ type: Message.BadRequestType }));
  });

  it('should handle ConflictException', () => {
    filter.catch(new ConflictException('Exists'), mockHost as any);
    expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.CONFLICT);
    expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ type: Message.ConflictType }));
  });

  it('should handle WrapperException', () => {
    filter.catch(new WrapperException('Ext error', 'Acme', HttpStatus.BAD_GATEWAY), mockHost as any);
    expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.BAD_GATEWAY);
    expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ source: 'Acme' }));
  });

  it('should fallback to unknown for base DomainException', () => {
    filter.catch(new DomainException('Error', HttpStatus.INTERNAL_SERVER_ERROR), mockHost as any);
    expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({ type: Message.InternalServerErrorType }));
  });
});
