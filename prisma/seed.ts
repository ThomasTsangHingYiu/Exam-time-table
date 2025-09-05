import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create demo users
  const hashedPassword = await bcrypt.hash('password123', 12)

  const manager = await prisma.user.upsert({
    where: { email: 'manager@demo.com' },
    update: {},
    create: {
      email: 'manager@demo.com',
      name: 'Demo Manager',
      role: 'MANAGER',
      password: hashedPassword,
    },
  })

  const staff = await prisma.user.upsert({
    where: { email: 'staff@demo.com' },
    update: {},
    create: {
      email: 'staff@demo.com',
      name: 'Demo Staff',
      role: 'STAFF',
      password: hashedPassword,
    },
  })

  // Create demo schools
  const school1 = await prisma.school.upsert({
    where: { name: 'St. Mary\'s College' },
    update: {},
    create: {
      name: 'St. Mary\'s College',
    },
  })

  const school2 = await prisma.school.upsert({
    where: { name: 'King\'s College' },
    update: {},
    create: {
      name: 'King\'s College',
    },
  })

  const school3 = await prisma.school.upsert({
    where: { name: 'Queen Elizabeth School' },
    update: {},
    create: {
      name: 'Queen Elizabeth School',
    },
  })

  // Create demo students
  const students = [
    {
      name: 'John Wong',
      schoolId: school1.id,
      formGrade: 'FORM4' as const,
      phone: '9876 5432',
      email: 'john.wong@student.com',
      examStartDate: new Date('2025-11-01'),
      examEndDate: new Date('2025-11-15'),
    },
    {
      name: 'Mary Chan',
      schoolId: school1.id,
      formGrade: 'FORM5' as const,
      phone: '9876 5433',
      email: 'mary.chan@student.com',
      examStartDate: new Date('2025-11-01'),
      examEndDate: new Date('2025-11-15'),
    },
    {
      name: 'Peter Lee',
      schoolId: school2.id,
      formGrade: 'FORM6' as const,
      phone: '9876 5434',
      email: 'peter.lee@student.com',
      examStartDate: new Date('2025-11-05'),
      examEndDate: new Date('2025-11-20'),
    },
    {
      name: 'Sarah Kim',
      schoolId: school2.id,
      formGrade: 'FORM4' as const,
      phone: '9876 5435',
      email: 'sarah.kim@student.com',
      contacted: false,
    },
    {
      name: 'David Chen',
      schoolId: school3.id,
      formGrade: 'FORM5' as const,
      phone: '9876 5436',
      email: 'david.chen@student.com',
      contacted: false,
    },
  ]

  for (const studentData of students) {
    await prisma.student.upsert({
      where: { email: studentData.email },
      update: {},
      create: studentData,
    })
  }

  console.log('Seed data created successfully!')
  console.log('Demo accounts:')
  console.log('Manager: manager@demo.com / password123')
  console.log('Staff: staff@demo.com / password123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
