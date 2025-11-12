import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class GetProductsQueryDto {
    @ApiProperty({ default: 1 })
    @Type(() => Number)
    @IsNumber({})
    page: number = 1
    @ApiProperty({ default: 10 })
    @Type(() => Number)
    @IsNumber({})
    pageSize: number = 10
    @ApiPropertyOptional()
    @IsOptional()
    @IsString({})
    search: number
}