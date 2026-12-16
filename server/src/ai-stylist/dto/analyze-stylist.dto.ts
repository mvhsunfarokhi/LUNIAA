import { IsIn, IsNotEmpty, IsString, Matches, MaxLength } from "class-validator";

export class AnalyzeStylistDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(6_000_000)
  @Matches(/^data:image\/(?:jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/)
  imageDataUrl!: string;

  @IsIn(["oval", "round", "square", "heart", "long"])
  faceShape!: "oval" | "round" | "square" | "heart" | "long";
}
