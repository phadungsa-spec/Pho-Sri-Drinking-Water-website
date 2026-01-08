import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log(" Starting database seeding...");

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: "admin@phosri.com" },
    update: {},
    create: {
      email: "admin@phosri.com",
      password: "$2b$10$hashedpassword", // In production, use proper hashing
      firstName: "ผู้ดูแลระบบ",
      lastName: "โพธิ์ศรี",
      phone: "095-212-5599",
      role: UserRole.ADMIN,
    },
  });

  // Create sample driver
  const driver = await prisma.user.upsert({
    where: { email: "driver@phosri.com" },
    update: {},
    create: {
      email: "driver@phosri.com",
      password: "$2b$10$hashedpassword",
      firstName: "สมชาย",
      lastName: "ใจดี",
      phone: "089-123-4567",
      role: UserRole.DRIVER,
    },
  });

  // Create sample customer
  const customer = await prisma.user.upsert({
    where: { email: "customer@phosri.com" },
    update: {},
    create: {
      email: "customer@phosri.com",
      password: "$2b$10$hashedpassword",
      firstName: "สมหญิง",
      lastName: "รักดี",
      phone: "081-234-5678",
      role: UserRole.CUSTOMER,
    },
  });

  // Create sample address for customer
  const address = await prisma.address.create({
    data: {
      userId: customer.id,
      street: "123/45 ถนนสุขุมวิท",
      district: "แขวงคลองเตย เขตคลองเตย",
      province: "กรุงเทพมหานคร",
      postalCode: "10110",
      isDefault: true,
    },
  });

  // Create products
  const products = await Promise.all([
    prisma.product.upsert({
      where: { id: "water-6pack" },
      update: {},
      create: {
        id: "water-6pack",
        name: "น้ำดื่มโพธิ์ศรี 6 ขวด",
        description: "น้ำดื่มคุณภาพสูง ปลอดภัย ผ่านมาตรฐาน อย.",
        price: 180,
        unit: "แพ็ค",
        stock: 100,
      },
    }),
    prisma.product.upsert({
      where: { id: "water-12pack" },
      update: {},
      create: {
        id: "water-12pack",
        name: "น้ำดื่มโพธิ์ศรี 12 ขวด",
        description: "น้ำดื่มคุณภาพสูง ปลอดภัย ผ่านมาตรฐาน อย.",
        price: 360,
        unit: "แพ็ค",
        stock: 200,
      },
    }),
    prisma.product.upsert({
      where: { id: "water-18pack" },
      update: {},
      create: {
        id: "water-18pack",
        name: "น้ำดื่มโพธิ์ศรี 18 ขวด",
        description: "น้ำดื่มคุณภาพสูง ปลอดภัย ผ่านมาตรฐาน อย.",
        price: 540,
        unit: "แพ็ค",
        stock: 150,
      },
    }),
  ]);

  // Create system settings
  await prisma.systemSetting.upsert({
    where: { key: "delivery_fee" },
    update: {},
    create: {
      key: "delivery_fee",
      value: "0",
      type: "number",
    },
  });

  await prisma.systemSetting.upsert({
    where: { key: "free_delivery_threshold" },
    update: {},
    create: {
      key: "free_delivery_threshold",
      value: "6",
      type: "number",
    },
  });

  await prisma.systemSetting.upsert({
    where: { key: "price_per_bottle" },
    update: {},
    create: {
      key: "price_per_bottle",
      value: "30",
      type: "number",
    },
  });

  console.log("✅ Database seeding completed!");
  console.log("Created users:", {
    admin: admin.email,
    driver: driver.email,
    customer: customer.email,
  });
  console.log("Created products:", products.length);
}

main()
  .catch((e) => {
    console.error("❌ Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
