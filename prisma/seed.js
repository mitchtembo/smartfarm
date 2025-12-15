
const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('agroatlas', 10)
  
  // Create Admin User
  const user = await prisma.user.upsert({
    where: { email: 'admin@agroatlas.com' },
    update: {},
    create: {
      email: 'admin@agroatlas.com',
      name: 'Farm Manager',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  // Seed Crops
  const crops = [
    { name: 'Tomato', variety: 'Gem', unit: 'kg' },
    { name: 'Cabbage', variety: 'Standard', unit: 'kg' }, // Assuming standard variety for Cabbage if not specified
  ]

  for (const crop of crops) {
    await prisma.produce.create({
      data: {
        name: crop.name,
        variety: crop.variety,
        unit: crop.unit,
      }
    })
  }

  console.log({ user })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
