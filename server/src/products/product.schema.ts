import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true, unique: true, index: true })
  slug!: string;

  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  price!: string;

  @Prop({ required: true })
  category!: string;

  @Prop({ required: true, enum: ["sun", "optical"] })
  kind!: "sun" | "optical";

  @Prop({ required: true })
  image!: string;

  @Prop({ required: true })
  hoverImage!: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
ProductSchema.index({ kind: 1, category: 1 });
