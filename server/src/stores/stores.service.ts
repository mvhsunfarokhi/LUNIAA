import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { FindStoresDto } from "./dto/find-stores.dto";
import { Store, StoreDocument } from "./store.schema";

const seedStores = [
  {
    name: "فروشگاه LUNIA ASP",
    address: "تهران، مجتمع مسئولیت ASP، پلاک ۲۴",
    city: "تهران",
    phone: "۰۲۱-۰۰۰۰۰۰۰۰",
    distanceKm: 2,
  },
];

@Injectable()
export class StoresService implements OnModuleInit {
  constructor(@InjectModel(Store.name) private readonly storeModel: Model<StoreDocument>) {}

  async onModuleInit() {
    if ((await this.storeModel.countDocuments()) === 0) {
      await this.storeModel.insertMany(seedStores);
    }
  }

  async findAll(query: FindStoresDto) {
    const location = query.location?.trim();
    const filter: Record<string, unknown> = {
      distanceKm: { $lte: query.radius },
    };
    if (location) {
      filter.$or = [
        { city: { $regex: location, $options: "i" } },
        { address: { $regex: location, $options: "i" } },
      ];
    }

    const stores = await this.storeModel.find(filter).sort({ distanceKm: 1 }).limit(query.limit).lean().exec();
    return { stores, total: stores.length };
  }
}
