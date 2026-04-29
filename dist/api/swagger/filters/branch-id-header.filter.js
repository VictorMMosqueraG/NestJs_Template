"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyBranchIdHeader = applyBranchIdHeader;
function applyBranchIdHeader(document, _app) {
    for (const path of Object.values(document.paths ?? {})) {
        for (const method of Object.values(path)) {
            if (!method.parameters)
                method.parameters = [];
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
//# sourceMappingURL=branch-id-header.filter.js.map