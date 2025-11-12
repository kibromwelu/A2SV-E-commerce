
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs'
const prisma = new PrismaClient();
async function main() {
    try {
        let defaultCategories = [
            { name: 'cloth', description: "This category includes men and women clothes." },
            { name: 'shoe', description: "This category includes men and women shoes." },
            { name: 'electronics', description: "This category includes all electronics devices." }
        ]
        let existingCategories = await prisma.category.findMany();
        if (!existingCategories?.length)
            await prisma.category.createMany({ data: defaultCategories })
        console.log("default categories seeded");
        let existingAdmin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
        if (!existingAdmin) {
            await prisma.user.create({
                data: {
                    username: "admin123",
                    password: await bcrypt.hash('password@A123', 10),
                    email: "admin@a2sv.com",
                    role: 'ADMIN'
                }
            })
        }

        console.log("Admin seeded successfully");
    } catch (error) {
        console.log(error.message);
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    });