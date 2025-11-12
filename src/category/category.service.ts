import { HttpException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CategoryService {
    constructor(private readonly prisma: PrismaService) { }
    async getCategories() {
        try {
            let categories = await this.prisma.category.findMany({ select: { id: true, name: true } });
            return {
                success: true,
                message: "Categories retrieved successfully",
                categories: categories,
                errors: []
            }
        } catch (error) {
            throw new HttpException(error.message, error.status || 500)
        }
    }
}
