"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurdRepository = void 0;
const http_status_codes_1 = require("http-status-codes");
const app_error_1 = require("../utils/app.error");
class CurdRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async create(data) {
        const res = await this.model.create(data);
        return res;
    }
    async destroy(data) {
        const res = await this.model.destroy({
            where: { id: data },
        });
        if (!res) {
            throw new app_error_1.AppError("not able to find resources", http_status_codes_1.StatusCodes.NOT_FOUND);
        }
        return res;
    }
    async getAll() {
        const res = await this.model.findAll();
        return res;
    }
    async get(data) {
        const res = await this.model.findByPk(data);
        if (!res) {
            throw new app_error_1.AppError("not able to find resources", http_status_codes_1.StatusCodes.NOT_FOUND);
        }
        return res;
    }
    async update(id, data) {
        const [updatedCount] = await this.model.update(data, {
            where: { id: id },
        });
        if (updatedCount === 0) {
            throw new app_error_1.AppError("Not able to find the resource", http_status_codes_1.StatusCodes.NOT_FOUND);
        }
        return updatedCount;
    }
}
exports.CurdRepository = CurdRepository;
//# sourceMappingURL=crud-repository.js.map