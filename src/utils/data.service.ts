import { Model, ModelStatic, Includeable, WhereOptions } from "sequelize";
import throwError from "../config/constants/throw.error";
import { errors } from "../config/constants/error.message";

class DataService<T extends Model> {
  model: ModelStatic<T>;
  include: Includeable[];

  constructor(model: ModelStatic<T>, include: Includeable[] = []) {
    this.model = model;
    this.include = include;
  }

  async list(
    where: WhereOptions = {},
    page = 1,
    limit: number | "inf" = 10,
    order: [string, "asc" | "desc"][] = [["created_at", "desc"]]
  ): Promise<{ rows: T[]; count: number } | undefined> {
    try {
      const { rows, count } = await this.model.findAndCountAll({
        where,
        include: this.include,
        limit: limit !== "inf" ? limit : undefined,
        offset: limit !== "inf" ? (page - 1) * limit : undefined,
        order,
      });
      return { rows, count };
    } catch (error: any) {
      throwError(error.message || String(error));
    }
  }

  async get(where: WhereOptions = {}): Promise<T | null | undefined> {
    try {
      const result = await this.model.findOne({
        where,
        include: this.include,
      });
      return result;
    } catch (error: any) {
      throwError(error.message || String(error));
    }
  }

  async create(body: any): Promise<T | undefined> {
    try {
      return await this.model.create(body);
    } catch (error: any) {
      throwError(error.message || String(error));
    }
  }

  async bulkCreate(body: any): Promise<T[] | undefined> {
    try {
      return await this.model.bulkCreate(body);
    } catch (error: any) {
      throwError(error.message || String(error));
    }
  }

  async update(where: WhereOptions, body: object): Promise<T | undefined> {
    try {
      const data: any = await this.model.findOne({ where });
      if (!data) throwError(errors.ID_NOT_FOUND, 404);
      Object.assign(data, body);
      return await data.save();
    } catch (error: any) {
      throwError(error.message || String(error));
    }
  }

  async delete(where: WhereOptions): Promise<number | undefined> {
    try {
      const instance = await this.model.findOne({ where });
      if (!instance) throwError(errors.ID_NOT_FOUND, 404);
      return await this.model.destroy({ where });
    } catch (error: any) {
      throwError(error.message || String(error));
    }
  }
}

export default DataService;
