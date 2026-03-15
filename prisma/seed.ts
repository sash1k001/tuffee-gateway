import * as bcrypt from 'bcrypt';
import { PrismaService } from '../src/prisma.service.js';

const prisma = new PrismaService();

async function main() {
    const hashedPassword = await bcrypt.hash('admin', 10);

    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            name: 'Admin',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'ADMIN',
        },
    });

    console.log(`admin успешно создан: ${admin}`);
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });