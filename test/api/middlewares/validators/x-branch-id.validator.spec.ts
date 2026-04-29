import { XBranchIdValidator } from '../../../../src/api/middlewares/validators/x-branch-id.validator.js';

describe('XBranchIdValidator', () => {
  let mockReq: any;
  let mockRes: any;

  beforeEach(() => {
    mockReq = { headers: {} };
    mockRes = { locals: {} };
  });

  it('should store branch id when present', () => {
    mockReq.headers['x-branch-id'] = 'branch-001';
    XBranchIdValidator.ensure(mockReq, mockRes);
    expect(mockRes.locals['x-branch-id']).toBe('branch-001');
  });

  it('should store null when missing', () => {
    XBranchIdValidator.ensure(mockReq, mockRes);
    expect(mockRes.locals['x-branch-id']).toBeNull();
  });
});
