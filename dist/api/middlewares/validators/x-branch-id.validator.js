"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.XBranchIdValidator = void 0;
class XBranchIdValidator {
    static ensure(req, res) {
        const branchId = req.headers['x-branch-id'];
        res.locals['x-branch-id'] = branchId ?? null;
    }
}
exports.XBranchIdValidator = XBranchIdValidator;
//# sourceMappingURL=x-branch-id.validator.js.map