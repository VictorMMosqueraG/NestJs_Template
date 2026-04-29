import { HeaderContextService } from '../../../src/infrastructure/services/header-context.service.js';

describe('HeaderContextService', () => {
  it('should return context with branchId', () => {
    const req = { res: { locals: { 'x-branch-id': 'b1' } } } as any;
    const service = new HeaderContextService(req);
    expect(service.getCurrentContext()!.branchId).toBe('b1');
  });

  it('should return undefined branchId when null in locals', () => {
    const req = { res: { locals: { 'x-branch-id': null } } } as any;
    const service = new HeaderContextService(req);
    expect(service.getCurrentContext()!.branchId).toBeUndefined();
  });

  it('should return null when no res', () => {
    const service = new HeaderContextService({ res: null } as any);
    expect(service.getCurrentContext()).toBeNull();
  });

  it('should return null when request undefined', () => {
    const service = new HeaderContextService(undefined as any);
    expect(service.getCurrentContext()).toBeNull();
  });

  it('should include branch in outgoing headers', () => {
    const req = { res: { locals: { 'x-branch-id': 'b1' } } } as any;
    const service = new HeaderContextService(req);
    const headers = service.getOutgoingHeaders();
    expect(headers['content-type']).toBe('application/json');
    expect(headers['x-branch-id']).toBe('b1');
  });

  it('should exclude branch from outgoing headers when missing', () => {
    const req = { res: { locals: { 'x-branch-id': null } } } as any;
    const service = new HeaderContextService(req);
    expect(service.getOutgoingHeaders()['x-branch-id']).toBeUndefined();
  });
});
