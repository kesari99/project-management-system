import { StatusCodes } from "http-status-codes";
import { AppError } from "../utils/app.error";
import { ModelStatic, Model } from "sequelize";

export class CurdRepository<T extends Model> {
  private model: ModelStatic<T>;

  constructor(model: any) {
    this.model = model;
  }

  async create(data: any) {
    const res = await this.model.create(data);
    return res;
  }

  async destroy(data: any) {
    const res = await this.model.destroy({
      where: { id: data },
    });

    if (!res) {
      throw new AppError("not able to find resources", StatusCodes.NOT_FOUND);
    }

    return res;
  }

  async getAll() {
    const res = await this.model.findAll();
    return res;
  }

  async get(data: any) {
    const res = await this.model.findByPk(data);

    if (!res) {
      throw new AppError("not able to find resources", StatusCodes.NOT_FOUND);
    }

    return res;
  }

  async update(id: any, data: any) {
    const [updatedCount] = await this.model.update(data, {
      where: { id: id },
    });

    if (updatedCount === 0) {
      throw new AppError(
        "Not able to find the resource",
        StatusCodes.NOT_FOUND,
      );
    }

    return updatedCount;
  }
}
