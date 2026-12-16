import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AiStylistModule } from "./ai-stylist/ai-stylist.module";
import { ContactModule } from "./contact/contact.module";
import { HealthController } from "./health/health.controller";
import { OrdersModule } from "./orders/orders.module";
import { ProductsModule } from "./products/products.module";
import { StoresModule } from "./stores/stores.module";

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI ?? "mongodb://localhost:27017/lunia"),
    ProductsModule,
    ContactModule,
    OrdersModule,
    AiStylistModule,
    StoresModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
