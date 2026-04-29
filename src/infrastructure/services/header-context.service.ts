import { Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { type Request } from 'express';
import { type HeaderContextServicePort } from '../interfaces/service/header-context.interface.js';
import { HeaderContextDto } from '../../core/shared/dtos/header-context.dto.js';

@Injectable({ scope: 1 })
export class HeaderContextService implements HeaderContextServicePort {
  constructor(
    @Inject(REQUEST)
    private readonly request: Request,
  ) {}

  getCurrentContext(): HeaderContextDto | null {
    if (!this.request?.res) return null;

    const context = new HeaderContextDto();
    context.branchId = this.request.res.locals['x-branch-id'] ?? undefined;

    return context;
  }

  getOutgoingHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'content-type': 'application/json',
    };

    const context = this.getCurrentContext();
    if (context?.branchId) {
      headers['x-branch-id'] = context.branchId;
    }

    return headers;
  }
}
