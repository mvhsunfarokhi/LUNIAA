import { Module } from "@nestjs/common";
import { AiStylistController } from "./ai-stylist.controller";
import { AiStylistService } from "./ai-stylist.service";

@Module({
  controllers: [AiStylistController],
  providers: [AiStylistService],
})
export class AiStylistModule {}
