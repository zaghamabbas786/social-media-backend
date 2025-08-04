"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting database seed...');
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = await prisma.user.upsert({
        where: { email: 'test@example.com' },
        update: {},
        create: {
            email: 'test@example.com',
            name: 'Test User',
            password: hashedPassword,
            role: 'FREE',
        },
    });
    console.log('✅ Test user created:', user.email);
    const workspace = await prisma.workspace.upsert({
        where: { id: 'test-workspace' },
        update: {},
        create: {
            id: 'test-workspace',
            name: 'Test Workspace',
            description: 'A test workspace for development',
        },
    });
    console.log('✅ Test workspace created:', workspace.name);
    await prisma.workspaceUser.upsert({
        where: {
            userId_workspaceId: {
                userId: user.id,
                workspaceId: workspace.id,
            }
        },
        update: {},
        create: {
            userId: user.id,
            workspaceId: workspace.id,
            role: 'OWNER',
        },
    });
    console.log('✅ Workspace user relationship created');
    const socialAccounts = await Promise.all([
        prisma.socialAccount.upsert({
            where: {
                platform_platformId: {
                    platform: 'TWITTER',
                    platformId: 'test-twitter-123',
                }
            },
            update: {},
            create: {
                platform: 'TWITTER',
                platformId: 'test-twitter-123',
                username: 'testuser',
                accessToken: 'test-access-token',
                refreshToken: 'test-refresh-token',
                isActive: true,
                userId: user.id,
            },
        }),
        prisma.socialAccount.upsert({
            where: {
                platform_platformId: {
                    platform: 'LINKEDIN',
                    platformId: 'test-linkedin-456',
                }
            },
            update: {},
            create: {
                platform: 'LINKEDIN',
                platformId: 'test-linkedin-456',
                username: 'testuser',
                accessToken: 'test-access-token',
                refreshToken: 'test-refresh-token',
                isActive: true,
                userId: user.id,
            },
        }),
    ]);
    console.log('✅ Test social accounts created:', socialAccounts.length);
    const posts = await Promise.all([
        prisma.post.create({
            data: {
                content: 'This is a test post for Twitter! #test #socialmedia',
                status: 'PUBLISHED',
                publishedAt: new Date(),
                userId: user.id,
                platforms: {
                    create: {
                        socialAccountId: socialAccounts[0].id,
                        status: 'PUBLISHED',
                        platformPostId: 'test-post-123',
                        publishedAt: new Date(),
                    },
                },
                analytics: {
                    create: {
                        likes: 25,
                        shares: 5,
                        comments: 3,
                        clicks: 12,
                        impressions: 150,
                        engagementRate: 8.5,
                    },
                },
            },
        }),
        prisma.post.create({
            data: {
                content: 'Another test post for LinkedIn. Professional content here!',
                status: 'SCHEDULED',
                scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
                userId: user.id,
                platforms: {
                    create: {
                        socialAccountId: socialAccounts[1].id,
                        status: 'SCHEDULED',
                    },
                },
            },
        }),
    ]);
    console.log('✅ Test posts created:', posts.length);
    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Test Account Details:');
    console.log('Email: test@example.com');
    console.log('Password: password123');
}
main()
    .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map