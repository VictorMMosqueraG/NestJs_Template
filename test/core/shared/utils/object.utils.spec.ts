import { stripUndefined, extractFilters } from '../../../../src/core/shared/utils/object.utils.js';

describe('stripUndefined', () => {
  it('should remove undefined values', () => {
    const result = stripUndefined({ name: 'John', email: undefined });
    expect(result).toEqual({ name: 'John' });
  });

  it('should keep null values', () => {
    const result = stripUndefined({ name: null, email: 'test@test.com' });
    expect(result).toEqual({ name: null, email: 'test@test.com' });
  });

  it('should return empty object when all undefined', () => {
    const result = stripUndefined({ a: undefined, b: undefined });
    expect(result).toEqual({});
  });

  it('should return same object when no undefined', () => {
    const obj = { name: 'John', email: 'john@test.com' };
    expect(stripUndefined(obj)).toEqual(obj);
  });
});

describe('extractFilters', () => {
  it('should remove pagination keys', () => {
    expect(extractFilters({ page: 1, page_size: 10, name: 'John' })).toEqual({ name: 'John' });
  });

  it('should remove sort and order keys', () => {
    expect(extractFilters({ sort: 'name', order: 'asc', email: 'test@test.com' })).toEqual({ email: 'test@test.com' });
  });

  it('should remove undefined values', () => {
    expect(extractFilters({ page: 1, name: undefined, email: 'test@test.com' })).toEqual({ email: 'test@test.com' });
  });

  it('should return empty object when only pagination keys', () => {
    expect(extractFilters({ page: 1, page_size: 10, sort: 'name', order: 'asc' })).toEqual({});
  });
});
