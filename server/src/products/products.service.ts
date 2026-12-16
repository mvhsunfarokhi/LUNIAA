import { Injectable, NotFoundException, OnModuleInit } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { seedProducts } from "./product.seed";
import { Product, ProductDocument } from "./product.schema";
import { ProductsQueryDto } from "./dto/products-query.dto";

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(@InjectModel(Product.name) private readonly productModel: Model<ProductDocument>) {}

  async onModuleInit() {
    if ((await this.productModel.countDocuments()) === 0) {
      await this.productModel.insertMany(seedProducts.map((product) => ({ ...product })));
    }
  }

  findAll(query: ProductsQueryDto) {
    const filter: Record<string, unknown> = {};
    if (query.kind) filter.kind = query.kind;
    if (query.category) filter.category = query.category;
    if (query.search) filter.name = { $regex: query.search, $options: "i" };

    return this.productModel.find(filter).sort({ kind: 1, slug: 1 }).lean().exec();
  }

  async findOne(slug: string) {
    const product = await this.productModel.findOne({ slug }).lean().exec();
    if (!product) throw new NotFoundException("محصول پیدا نشد.");
    return product;
  }
}
