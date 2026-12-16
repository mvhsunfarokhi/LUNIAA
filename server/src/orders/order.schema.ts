import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

@Schema({ _id: false })
export class OrderItem {
  @Prop({ required: true })
  slug!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  price!: string;

  @Prop({ required: true, min: 1 })
  quantity!: number;

  @Prop({ required: true })
  image!: string;
}

export const OrderItemSchema = SchemaFactory.createForClass(OrderItem);
export type OrderDocument = HydratedDocument<Order>;

@Schema({ timestamps: true })
export class Order {
  @Prop({ type: [OrderItemSchema], required: true })
  items!: OrderItem[];

  @Prop({ required: true, min: 0 })
  total!: number;

  @Prop({ default: "pending", enum: ["pending", "confirmed", "cancelled"] })
  status!: "pending" | "confirmed" | "cancelled";

  @Prop({ lowercase: true, trim: true })
  customerEmail?: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
