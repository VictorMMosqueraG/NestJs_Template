import { HeaderValidationMiddleware } from '../../../src/api/middlewares/header-validation.middleware.js';

describe('HeaderValidationMiddleware', () => {
  let middleware: HeaderValidationMiddleware;
  let mockNext: jest.Mock;

  beforeEach(() => {
    middleware = new HeaderValidationMiddleware();
    mockNext = jest.fn();
  });

  it('should call next', () => {
    middleware.use({ headers: {} } as any, { locals: {} } as any, mockNext);
    expect(mockNext).toHaveBeenCalled();
  });

  it('should store branch id in locals', () => {
    const res = { locals: {} } as any;
    middleware.use({ headers: { 'x-branch-id': 'b1' } } as any, res, mockNext);
    expect(res.locals['x-branch-id']).toBe('b1');
  });
});
