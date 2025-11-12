import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto, GetProductsQueryDto } from './dto';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CurrentUserId, Roles } from 'src/common/decorators';
import { JwtGuard } from 'src/common/guards';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { GetProductsresponse } from './response';

@Controller('product')
export class ProductController {
    constructor(private readonly productService: ProductService) { }

    @Post('/')
    @ApiBearerAuth()
    @UseGuards(JwtGuard, RolesGuard)
    @Roles("ADMIN")
    @ApiOperation({
        summary: "Create product",
        description: "Add new product to the ecommerce by admins."
    })
    async createProduct(@Body() data: CreateProductDto, @CurrentUserId() userId: string) {
        return await this.productService.createProduct(data, userId);
    }

    @Put('/:id')
    @ApiBearerAuth()
    @UseGuards(JwtGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiOperation({
        summary: "Update product",
        description: "Update existing product"
    })
    @ApiBody({
        type: CreateProductDto
    })
    async updateProduct(@Body() data: Partial<CreateProductDto>, @Param('id') id: string) {
        return await this.productService.updateProduct(id, data);
    }

    @Get('/')
    // @UseGuards(JwtGuard)
    @ApiOperation({
        summary: "Get products list and search",
        description: "Get products list by users"
    })
    @ApiResponse({
        type: GetProductsresponse,
        status: HttpStatus.OK
    })
    async getProducts(@Query() query: GetProductsQueryDto): Promise<GetProductsresponse> {
        return this.productService.getProducts(query);
    }

    @Get('/:id')
    @ApiOperation({
        summary: "Get product detail",
        description: "This endpoint is used to retrieve the detail of a selected product"
    })
    async getProductDetail(@Param('id') id: string) {
        return await this.productService.getProductDetail(id);
    }
    @Delete('/:id')
    @ApiBearerAuth()
    @UseGuards(JwtGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiOperation({
        summary: 'Delete product',
        description: 'This endpoint is used to remove product by admin'
    })
    async deleteProduct(@Param('id') id: string) {
        return await this.productService.deleteProduct(id)
    }
}
