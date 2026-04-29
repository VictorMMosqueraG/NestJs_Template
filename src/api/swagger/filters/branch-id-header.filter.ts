import { type INestApplication } from '@nestjs/common';
import { type OpenAPIObject } from '@nestjs/swagger';

export function applyBranchIdHeader(document: OpenAPIObject, _app: INestApplication): void {
  for (const path of Object.values(document.paths ?? {})) {
    for (const method of Object.values(path as Record<string, any>)) {
      if (!method.parameters) method.parameters = [];
      method.parameters.push({
        name: 'X-Branch-ID',
        in: 'header',
        required: false,
        schema: { type: 'string' },
        description: 'Identificador de la sucursal (opcional)',
      });
    }
  }
}
