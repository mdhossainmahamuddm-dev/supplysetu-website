// Idempotent seed: safe to run on every start (upserts only, never resets admin password).
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();
async function main() {
  const rows = [
    ['Gadgets & Mobile Accessories', 'গ্যাজেট ও মোবাইল অ্যাক্সেসরিজ', 'mobile-accessories'],
    ['Home & Kitchen', 'হোম ও কিচেন', 'kitchen-home'],
    ['Beauty Tools', 'বিউটি টুলস', 'beauty-tools'],
  ];
  for (const [name, nameBn, slug] of rows) {
    await prisma.category.upsert({ where: { slug }, update: {}, create: { name, nameBn, slug } });
  }
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (email && password) {
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.upsert({
      where: { email: email.toLowerCase() },
      update: {},
      create: { email: email.toLowerCase(), passwordHash, name: 'SupplySetu Admin', role: 'ADMIN', status: 'ACTIVE' },
    });
    console.log('Seed admin created/confirmed.');
  } else {
    console.log('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to create admin.');
  }
}
main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
