import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateOrderDto } from "./dto/create-order.dto";
import { Order, OrderDocument } from "./order.schema";
import { ProductsService } from "../products/products.service";

function priceToNumber(price: string) {
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
  const normalized = price
    .replace(/[۰-۹]/g, (digit) => String(persianDigits.indexOf(digit)))
    .replace("تومان", "")
    .replace(/[٬,]/g, "")
    .trim();
  return Number(normalized) || 0;
}

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<OrderDocument>,
    private readonly productsService: ProductsService,
  ) {}

  async create(dto: CreateOrderDto) {
    const products = await Promise.all(dto.items.map((item) => this.productsService.findOne(item.slug).catch(() => null)));
    if (products.some((product) => !product)) {
      throw new BadRequestException("یکی از محصولات سفارش پیدا نشد.");
    }

    const normalizedItems = dto.items.map((item, index) => {
      const product = products[index];
      if (!product) throw new BadRequestException("محصول سفارش نامعتبر است.");
      return {
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: item.quantity,
      };
    });
    const total = normalizedItems.reduce((sum, item) => sum + priceToNumber(item.price) * item.quantity, 0);
    const order = await this.orderModel.create({
      items: normalizedItems,
      total,
      status: "pending",
      customerEmail: dto.customerEmail,
    });
    return {
      id: order._id.toString(),
      status: order.status,
      message: "سفارش شما ثبت شد و برای هماهنگی آماده است.",
    };
  }
}
