import { ApiProperty } from "@nestjs/swagger"
import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, MaxLength, Min, MinLength } from "class-validator"

export class CreateProductDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    @MaxLength(100)
    name: string
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @MinLength(10)
    description: string
    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    price: number
    @ApiProperty()
    @IsNotEmpty()
    @IsInt()
    @Min(0)
    stock: number
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    category: string

}