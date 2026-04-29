"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResultDataDto = exports.ResultDto = void 0;
const openapi = require("@nestjs/swagger");
class ResultDto {
    message;
    constructor(message) {
        this.message = message;
    }
    static success(message) {
        return new ResultDto(message);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { message: { required: true, type: () => String } };
    }
}
exports.ResultDto = ResultDto;
class ResultDataDto {
    results;
    constructor(results) {
        this.results = results;
    }
    static success(results) {
        return new ResultDataDto(results);
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { results: { required: true } };
    }
}
exports.ResultDataDto = ResultDataDto;
//# sourceMappingURL=result.dto.js.map