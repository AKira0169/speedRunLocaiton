import { IsArray, IsNumber, IsString } from 'class-validator';

export class CreateLocationDto {
  @IsString()
  name: string;
  @IsNumber()
  lat: number;
  @IsNumber()
  lng: number;
  @IsArray()
  @IsString({ each: true })
  tags: string[];
}
