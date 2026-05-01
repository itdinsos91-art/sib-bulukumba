import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Check if admin user already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: 'admin@bulukumbakab.go.id' },
  })

  if (existingAdmin) {
    console.log('✅ Admin user already exists, skipping...')
  } else {
    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12)

    const admin = await prisma.user.create({
      data: {
        email: 'admin@bulukumbakab.go.id',
        password: hashedPassword,
        name: 'Administrator',
        role: 'admin',
        position: 'System Administrator',
        phone: '081234567890',
        isActive: true,
      },
    })

    console.log('✅ Created admin user:', admin.email)
    console.log('   Password: admin123')
  }

  // Check if OPD user exists
  const existingOPD = await prisma.user.findUnique({
    where: { email: 'opd@bulukumbakab.go.id' },
  })

  if (existingOPD) {
    console.log('✅ OPD user already exists, skipping...')
  } else {
    const hashedPassword = await bcrypt.hash('opd123', 12)

    const opd = await prisma.user.create({
      data: {
        email: 'opd@bulukumbakab.go.id',
        password: hashedPassword,
        name: 'OPD User',
        role: 'opd',
        opd: 'Diskominfo',
        position: 'Kepala Bidang Inovasi',
        phone: '081234567891',
        isActive: true,
      },
    })

    console.log('✅ Created OPD user:', opd.email)
    console.log('   Password: opd123')
  }

  // Check if Penilai user exists
  const existingPenilai = await prisma.user.findUnique({
    where: { email: 'penilai@bulukumbakab.go.id' },
  })

  if (existingPenilai) {
    console.log('✅ Penilai user already exists, skipping...')
  } else {
    const hashedPassword = await bcrypt.hash('penilai123', 12)

    const penilai = await prisma.user.create({
      data: {
        email: 'penilai@bulukumbakab.go.id',
        password: hashedPassword,
        name: 'Penilai Utama',
        role: 'penilai',
        position: 'Evaluator',
        phone: '081234567892',
        isActive: true,
      },
    })

    console.log('✅ Created Penilai user:', penilai.email)
    console.log('   Password: penilai123')
  }

  // Check if regular user exists
  const existingUser = await prisma.user.findUnique({
    where: { email: 'user@bulukumbakab.go.id' },
  })

  if (existingUser) {
    console.log('✅ Regular user already exists, skipping...')
  } else {
    const hashedPassword = await bcrypt.hash('user123', 12)

    const user = await prisma.user.create({
      data: {
        email: 'user@bulukumbakab.go.id',
        password: hashedPassword,
        name: 'User Demo',
        role: 'user',
        phone: '081234567893',
        isActive: true,
      },
    })

    console.log('✅ Created regular user:', user.email)
    console.log('   Password: user123')
  }

  // Get user IDs for creating innovations
  const opdUser = await prisma.user.findUnique({ where: { email: 'opd@bulukumbakab.go.id' } })
  const penilaiUser = await prisma.user.findUnique({ where: { email: 'penilai@bulukumbakab.go.id' } })

  // Create sample innovations
  if (opdUser) {
    const innovationsData = [
      {
        title: 'Si-Dokter Pintar',
        slug: 'si-dokter-pintar',
        description: 'Sistem integrasi data kesehatan terpadu untuk percepatan pelayanan medis di puskesmas.',
        category: 'Kesehatan',
        opd: 'Dinas Kesehatan',
        status: 'Implementasi' as const,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPJQzSmnar8j806LF1Cr1f6L1h8SB72U6iNI6btbudxsZxSMZe5mz3JQ4cW7OvFZ0kJe3MlwCL75Eg2llYCjxIpNA6mYZEq1L4P6G5lxzGC0fh8tx5MBASwKIwowArnjI5GI6Rxd45odagxmvCFje2ZXZxdtQ0i_38mr5SVCsxSd_mog-dIN8v38oZw7C0Ywd0z5-4clloDAr0IY5CALTVKdTegYG_6dCvMGbt9-FEkBSSGYqKo-owunXQwcH3kFsdBPScmb58_LI',
        badge: 'TOP 45 KIPP',
        authorId: opdUser.id,
      },
      {
        title: 'Layar Pinisi Edu',
        slug: 'layar-pinisi-edu',
        description: 'Platform pembelajaran digital berbasis kearifan lokal untuk siswa di seluruh wilayah kabupaten.',
        category: 'Pendidikan',
        opd: 'Dinas Pendidikan',
        status: 'Implementasi' as const,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDH-0ZzVoDo1DV_GUR2tuwDSE0_wV7fHJJ4FOA1ujGTYr_yNetfOxSA_SS5l9-SToshWYi3EUeC7RmgY0AcA791cmed37NWcNF9A-_amsZZaWkHPrsl1hPs1AcEvOgXWagNz9GoFdOEfRrRt3YYdt9Qt5a0Yb4j36antJPSzvsL-jGkYRffNaQDZo3yMm1lFaBMPmeHXixmkfIaQarcrnySYSmiyrL8S5ADmurwlOzw3QVJp_j73tveNiyGU6rdo_jAG-OJNPHVkNI',
        authorId: opdUser.id,
      },
      {
        title: 'E-Panrita Office',
        slug: 'e-panrita-office',
        description: 'Transformasi persuratan digital tanpa kertas (paperless) untuk meningkatkan efisiensi birokrasi.',
        category: 'Administrasi',
        opd: 'Sekretariat Daerah',
        status: 'Selesai' as const,
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZ20CsefUK_LIBlJm_DBKEnoOBlp4wjtI9rOZ-pAl_qbAcxmDzA1DzgMyEhzQNdg69TJAV_kYA8qJg_Dyv748d1oM2Nk0uCCSRt8Za2MvsVr4ClkQrU3SDtq3GNAbco0kynDfZZA_Mp0fIiVkpx3IJRqsZCjz-2ULC68RrBc4x2qov55AfXQj5LdQlqQj_LZP-XI_pXuNw2ODu7S3nVtAsDgd720CNlJ798aMpuZEvv8rBjsGvyrgYnh22k_Igz5BttS2WQjQuq_M',
        badge: 'Unggulan',
        authorId: opdUser.id,
      },
      {
        title: 'Sistem Irigasi Pintar',
        slug: 'sistem-irigasi-pintar',
        description: 'IoT-based irrigation system untuk efisiensi penggunaan air pada lahan pertanian.',
        category: 'Digital',
        opd: 'Dinas Pertanian',
        status: 'Uji Coba' as const,
        authorId: opdUser.id,
      },
      {
        title: 'E-Puskesmas Terpadu',
        slug: 'e-puskesmas-terpadu',
        description: 'Platform digital pelayanan kesehatan primer dengan integrasi antrian dan rekam medis.',
        category: 'Kesehatan',
        opd: 'Dinas Kesehatan',
        status: 'Uji Coba' as const,
        authorId: opdUser.id,
      },
    ]

    for (const innovation of innovationsData) {
      const existing = await prisma.innovation.findUnique({
        where: { slug: innovation.slug },
      })

      if (!existing) {
        await prisma.innovation.create({ data: innovation })
        console.log('✅ Created innovation:', innovation.title)
      } else {
        console.log('✅ Innovation already exists:', innovation.title)
      }
    }

    // Create sample evaluations
    if (penilaiUser) {
      const innovations = await prisma.innovation.findMany()
      const evaluationsData = innovations.slice(0, 3).map((inn, index) => ({
        innovationId: inn.id,
        benefit: 85 - index * 5,
        innovation: 80 - index * 3,
        creativity: 88 - index * 4,
        implementation: 82 - index * 6,
        totalScore: 0,
        notes: `Evaluasi dilakukan dengan standar KIPP tahun 2024. Inovasi ini menunjukkan potensi yang baik.`,
        aiSuggestions: 'Pertimbangkan untuk meningkatkan skalabilitas implementasi.',
        aiConfidence: 0.85,
        evaluatorId: penilaiUser.id,
        status: 'Approved' as const,
      }))

      for (const evalData of evaluationsData) {
        evalData.totalScore = (evalData.benefit + evalData.innovation + evalData.creativity + evalData.implementation) / 4
        
        const existing = await prisma.evaluation.findFirst({
          where: {
            innovationId: evalData.innovationId,
            evaluatorId: evalData.evaluatorId,
          },
        })

        if (!existing) {
          await prisma.evaluation.create({ data: evalData })
          console.log('✅ Created evaluation for innovation:', evalData.innovationId)
        } else {
          console.log('✅ Evaluation already exists for innovation:', evalData.innovationId)
        }
      }
    }
  }

  console.log('🌱 Database seed completed!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
