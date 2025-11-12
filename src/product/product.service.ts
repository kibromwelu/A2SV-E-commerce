import { HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto, GetProductsQueryDto } from './dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { error } from 'console';
import { GetProductsresponse } from './response';
import { contains } from 'class-validator';

@Injectable()
export class ProductService {


    constructor(private readonly prisma: PrismaService) { }
    async createProduct(data: CreateProductDto, userId) {
        try {
            let { name, description, price, stock, category } = data
            let product = await this.prisma.product.create({
                data: {
                    name, description, price, stock, categoryId: category, userId: userId
                },
                select: {
                    id: true,
                    name: true,
                    description: true,
                    price: true,
                    stock: true,
                    category: {
                        select: {
                            name: true,
                            id: true
                        }
                    },
                }
            })
            return {
                success: true,
                message: "product created successfully",
                product: product,
                errors: []
            }
        } catch (error) {
            throw new HttpException(error.message, error.status || 500)
        }
    }
    async updateProduct(id: string, data: Partial<CreateProductDto>) {
        try {
            let { category, name, description, price, stock } = data;
            let product = await this.prisma.product.update({
                where: { id },
                data: {
                    name, description, price, stock, categoryId: category
                },
                select: {
                    id: true,
                    name: true,
                    description: true,
                    price: true,
                    stock: true,
                    category: {
                        select: {
                            name: true,
                            id: true
                        }
                    },
                }
            })
            return {
                success: true,
                message: "product created successfully",
                product: product,
                errors: []
            }
        } catch (error) {
            throw new HttpException(error.message, error.status || 500)
        }
    }

    async getProducts(query: GetProductsQueryDto): Promise<GetProductsresponse> {
        try {
            let { page, pageSize, search } = query;
            let where: any = {};
            if (search) {
                where.name = { contains: search, mode: 'insensitive' }
            }
            let skip = (page - 1) * pageSize;
            let products = await this.prisma.product.findMany({
                where,
                select: {
                    id: true,
                    name: true,
                    description: true,
                    price: true,
                    stock: true,
                    category: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                },
                take: pageSize,
                skip: skip
            })
            let totalProducts = await this.prisma.product.count({ where })
            return {
                success: true,
                message: "products retrieved successfully",
                pageSize: pageSize,
                currentPage: page,
                totalPages: totalProducts / pageSize,
                totalProducts: totalProducts,
                products
            }
        } catch (error) {
            throw new HttpException(error.message, error.status || 500)
        }
    }
    async getProductDetail(id: string) {
        try {
            let product = await this.prisma.product.findUnique({
                where: { id },
                select: {
                    id: true,
                    name: true,
                    description: true,
                    stock: true,
                    price: true,
                    category: {
                        select: {
                            id: true,
                            name: true
                        }
                    },
                }
            });
            if (!product) {
                throw new NotFoundException("Product not found")
            }
            return {
                success: true,
                message: "Product retrieved successfully",
                product,
                errors: []
            }
        } catch (error) {
            throw new HttpException(error.message, error.status || 500)
        }
    }

    async deleteProduct(id: string) {
        try {
            let product = await this.prisma.product.findUnique({ where: { id } });
            if (!product) {
                throw new NotFoundException("Product not found")
            }
            await this.prisma.product.delete({ where: { id } });
            return {
                success: true,
                message: "Product deleted successfully.",
                errors: []
            }
        } catch (error) {
            throw new HttpException(error.message, error.status || 500)
        }
    }

}
