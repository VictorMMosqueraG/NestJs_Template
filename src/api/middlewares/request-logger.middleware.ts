import { Injectable, Logger, type NestMiddleware } from '@nestjs/common';
import { type Request, type Response, type NextFunction } from 'express';

type LogLevel = 'log' | 'warn' | 'error';

const LOG_LEVELS: Array<[number, LogLevel]> = [
  [500, 'error'],
  [400, 'warn'],
  [0, 'log'],
];

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction): void {
    const start = Date.now();
    const { method, originalUrl } = req;

    res.on('finish', () => {
      const message = `${method} ${originalUrl} ${res.statusCode} ${Date.now() - start}ms`;
      const [, level] = LOG_LEVELS.find(([min]) => res.statusCode >= min) ?? [0, 'log' as LogLevel];

      this.logger[level](message);
    });

    next();
  }
}
