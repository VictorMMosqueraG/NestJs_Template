export class ResultDto {
  readonly message: string;

  constructor(message: string) {
    this.message = message;
  }

  static success(message: string): ResultDto {
    return new ResultDto(message);
  }
}

export class ResultDataDto<T> {
  readonly results: T;

  constructor(results: T) {
    this.results = results;
  }

  static success<T>(results: T): ResultDataDto<T> {
    return new ResultDataDto(results);
  }
}
