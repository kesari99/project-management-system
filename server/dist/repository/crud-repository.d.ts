import { Model } from "sequelize";
export declare class CurdRepository<T extends Model> {
    private model;
    constructor(model: any);
    create(data: any): Promise<T>;
    destroy(data: any): Promise<number>;
    getAll(): Promise<T[]>;
    get(data: any): Promise<T>;
    update(id: any, data: any): Promise<number>;
}
//# sourceMappingURL=crud-repository.d.ts.map