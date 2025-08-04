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
exports.SocialAccountsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const social_accounts_service_1 = require("./social-accounts.service");
const create_social_account_dto_1 = require("./dto/create-social-account.dto");
const update_social_account_dto_1 = require("./dto/update-social-account.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let SocialAccountsController = class SocialAccountsController {
    constructor(socialAccountsService) {
        this.socialAccountsService = socialAccountsService;
    }
    create(createSocialAccountDto, req) {
        return this.socialAccountsService.create(createSocialAccountDto, req.user.id);
    }
    findAll(req) {
        return this.socialAccountsService.findAll(req.user.id);
    }
    getPlatforms() {
        return this.socialAccountsService.getPlatforms();
    }
    findOne(id, req) {
        return this.socialAccountsService.findOne(id, req.user.id);
    }
    update(id, updateSocialAccountDto, req) {
        return this.socialAccountsService.update(id, updateSocialAccountDto, req.user.id);
    }
    remove(id, req) {
        return this.socialAccountsService.remove(id, req.user.id);
    }
    refreshToken(id, req) {
        return this.socialAccountsService.refreshToken(id, req.user.id);
    }
};
exports.SocialAccountsController = SocialAccountsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Connect a social media account' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Account connected successfully' }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Account already exists for this platform',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_social_account_dto_1.CreateSocialAccountDto, Object]),
    __metadata("design:returntype", void 0)
], SocialAccountsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all connected social accounts' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Accounts retrieved successfully' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SocialAccountsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('platforms'),
    (0, swagger_1.ApiOperation)({ summary: 'Get available social platforms' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Platforms retrieved successfully' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SocialAccountsController.prototype, "getPlatforms", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get social account by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Account retrieved successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Account not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SocialAccountsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update social account' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Account updated successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Account not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_social_account_dto_1.UpdateSocialAccountDto, Object]),
    __metadata("design:returntype", void 0)
], SocialAccountsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Disconnect social account' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Account disconnected successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Account not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SocialAccountsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/refresh-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Refresh social account token' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Token refresh initiated' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Account not found' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SocialAccountsController.prototype, "refreshToken", null);
exports.SocialAccountsController = SocialAccountsController = __decorate([
    (0, swagger_1.ApiTags)('Social Accounts'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('social-accounts'),
    __metadata("design:paramtypes", [social_accounts_service_1.SocialAccountsService])
], SocialAccountsController);
//# sourceMappingURL=social-accounts.controller.js.map