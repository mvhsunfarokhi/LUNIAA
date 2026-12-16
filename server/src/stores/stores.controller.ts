import { Controller, Get, Query } from "@nestjs/common";
import { FindStoresDto } from "./dto/find-stores.dto";
import { StoresService } from "./stores.service";

@Controller("stores")
export class StoresController {
  constructor(private readonly storesService: StoresService) {}

  @Get()
  findAll(@Query() query: FindStoresDto) {
    return this.storesService.findAll(query);
  }
}
