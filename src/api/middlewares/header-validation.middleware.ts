import { Injectable, type NestMiddleware } from '@nestjs/common';
import { type Request, type Response, type NextFunction } from 'express';
import { XBranchIdValidator } from './validators/x-branch-id.validator.js';

@Injectable()
export class HeaderValidationMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    XBranchIdValidator.ensure(req, res);

    next();
  }
}
