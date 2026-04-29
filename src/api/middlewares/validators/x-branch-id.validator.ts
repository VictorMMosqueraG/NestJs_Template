import { type Request, type Response } from 'express';

export class XBranchIdValidator {
  static ensure(req: Request, res: Response): void {
    const branchId = req.headers['x-branch-id'] as string | undefined;

    res.locals['x-branch-id'] = branchId ?? null;
  }
}
