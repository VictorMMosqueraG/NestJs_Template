"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HeaderContextService = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const header_context_dto_js_1 = require("../../core/shared/dtos/header-context.dto.js");
let HeaderContextService = class HeaderContextService {
    request;
    constructor(request) {
        this.request = request;
    }
    getCurrentContext() {
        if (!this.request?.res)
            return null;
        const context = new header_context_dto_js_1.HeaderContextDto();
        context.branchId = this.request.res.locals['x-branch-id'] ?? undefined;
        return context;
    }
    getOutgoingHeaders() {
        const headers = {
            'content-type': 'application/json',
        };
        const context = this.getCurrentContext();
        if (context?.branchId) {
            headers['x-branch-id'] = context.branchId;
        }
        return headers;
    }
};
exports.HeaderContextService = HeaderContextService;
exports.HeaderContextService = HeaderContextService = __decorate([
    (0, common_1.Injectable)({ scope: 1 }),
    __param(0, (0, common_1.Inject)(core_1.REQUEST)),
    __metadata("design:paramtypes", [Object])
], HeaderContextService);
//# sourceMappingURL=header-context.service.js.map