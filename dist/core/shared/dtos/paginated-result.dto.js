"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaginatedResultDto = void 0;
const openapi = require("@nestjs/swagger");
class PaginatedResultDto {
    results;
    total;
    page;
    page_size;
    has_next;
    has_prev;
    constructor(total, page, pageSize, results) {
        this.results = results;
        this.total = Math.max(0, total);
        this.page = page;
        this.page_size = pageSize;
        this.has_next = page < (this.total > 0 ? Math.ceil(this.total / pageSize) : 0);
        this.has_prev = page > 1;
    }
    static success(total, page, pageSize, results) {
        return new PaginatedResultDto(total, page, pageSize, results);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { results: { required: true }, total: { required: true, type: () => Number }, page: { required: true, type: () => Number }, page_size: { required: true, type: () => Number }, has_next: { required: true, type: () => Boolean }, has_prev: { required: true, type: () => Boolean } };
    }
}
exports.PaginatedResultDto = PaginatedResultDto;
//# sourceMappingURL=paginated-result.dto.js.map