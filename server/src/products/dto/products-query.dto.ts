import { IsIn, IsOptional, IsString, MaxLength } from "class-validator";

export class ProductsQueryDto {
  @IsOptional()
  @IsIn(["sun", "optical"])
  kind?: "sun" | "optical";

  @IsOptional()
  @IsString()
  @MaxLength(40)
  category?: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  search?: string;
}
