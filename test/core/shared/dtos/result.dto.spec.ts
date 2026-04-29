import { ResultDto, ResultDataDto } from '../../../../src/core/shared/dtos/result.dto.js';

describe('ResultDto', () => {
  it('should create with message', () => {
    const result = new ResultDto('test message');
    expect(result.message).toBe('test message');
  });

  it('should create via static success', () => {
    const result = ResultDto.success('operation completed');
    expect(result).toBeInstanceOf(ResultDto);
    expect(result.message).toBe('operation completed');
  });
});

describe('ResultDataDto', () => {
  it('should create with data', () => {
    const data = { id: '1', name: 'John' };
    const result = new ResultDataDto(data);
    expect(result.results).toEqual(data);
  });

  it('should create via static success', () => {
    const data = { id: '1' };
    const result = ResultDataDto.success(data);
    expect(result).toBeInstanceOf(ResultDataDto);
    expect(result.results).toEqual(data);
  });
});
