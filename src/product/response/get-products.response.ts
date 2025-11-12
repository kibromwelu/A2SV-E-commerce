import { ApiProperty } from "@nestjs/swagger"
import { IsArray, IsBoolean, IsInt, IsNumber, IsString } from "class-validator"
class CategoryItem {
    @ApiProperty()
    @IsString()
    id: string
    @ApiProperty()
    @IsString()
    name: string
}
class ProductItem {
    @ApiProperty()
    @IsString()
    id: string
    @ApiProperty()
    @IsString()
    name: string
    @ApiProperty()
    @IsString()
    description: string
    @ApiProperty()
    @IsNumber()
    price: number
    @ApiProperty()
    @IsInt()
    stock: number
    @ApiProperty({
        type: [CategoryItem]
    })
    category: CategoryItem
}
export class GetProductsresponse {
    @ApiProperty()
    @IsBoolean()
    success: boolean
    @ApiProperty()
    @IsString()
    message: string
    @ApiProperty()
    @IsInt()
    currentPage: number
    @ApiProperty()
    @IsInt()
    pageSize: number
    @ApiProperty()
    @IsInt()
    totalPages: number
    @ApiProperty()
    @IsInt()
    totalProducts: number
    @ApiProperty({
        type: [ProductItem]
    })
    @IsArray()
    products: ProductItem[]

}