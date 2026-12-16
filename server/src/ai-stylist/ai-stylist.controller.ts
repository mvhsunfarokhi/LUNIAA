import { Body, Controller, Post } from "@nestjs/common";
import { AnalyzeStylistDto } from "./dto/analyze-stylist.dto";
import { AiStylistService } from "./ai-stylist.service";

@Controller("ai/stylist")
export class AiStylistController {
  constructor(private readonly aiStylistService: AiStylistService) {}

  @Post()
  analyze(@Body() dto: AnalyzeStylistDto) {
    return this.aiStylistService.analyze(dto);
  }
}
