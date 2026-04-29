import { type NestMiddleware } from '@nestjs/common';
import { type Request, type Response, type NextFunction } from 'express';
export declare class HeaderValidationMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction): void;
}
