import { PaginatedResultDto } from '../../../../src/core/shared/dtos/paginated-result.dto.js';

describe('PaginatedResultDto', () => {
  it('should create with pagination metadata', () => {
    const result = PaginatedResultDto.success(50, 1, 10, [{ id: '1' }]);
    expect(result.results).toEqual([{ id: '1' }]);
    expect(result.total).toBe(50);
    expect(result.page).toBe(1);
    expect(result.page_size).toBe(10);
  });

  it('should calculate has_next true when more pages exist', () => {
    expect(PaginatedResultDto.success(50, 1, 10, []).has_next).toBe(true);
  });

  it('should calculate has_next false on last page', () => {
    expect(PaginatedResultDto.success(10, 1, 10, []).has_next).toBe(false);
  });

  it('should calculate has_prev false on first page', () => {
    expect(PaginatedResultDto.success(50, 1, 10, []).has_prev).toBe(false);
  });

  it('should calculate has_prev true on second page', () => {
    expect(PaginatedResultDto.success(50, 2, 10, []).has_prev).toBe(true);
  });

  it('should handle zero total', () => {
    const result = PaginatedResultDto.success(0, 1, 10, []);
    expect(result.total).toBe(0);
    expect(result.has_next).toBe(false);
  });

  it('should handle negative total as zero', () => {
    expect(PaginatedResultDto.success(-5, 1, 10, []).total).toBe(0);
  });
});
