"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripUndefined = stripUndefined;
exports.extractFilters = extractFilters;
function stripUndefined(obj) {
    return Object.fromEntries(Object.entries(obj).filter(([, value]) => value !== undefined));
}
function extractFilters(dto) {
    const paginationKeys = new Set(['page', 'page_size', 'sort', 'order']);
    return Object.fromEntries(Object.entries(dto).filter(([key, value]) => !paginationKeys.has(key) && value !== undefined));
}
//# sourceMappingURL=object.utils.js.map