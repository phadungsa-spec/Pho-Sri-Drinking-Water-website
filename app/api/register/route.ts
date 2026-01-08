// app/api/register/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { UserRole } from '@prisma/client'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { fullName, email, password, phone, address } = body

    if (!fullName || !email || !password || !address) {
      return NextResponse.json({ error: 'ข้อมูลไม่ครบ' }, { status: 400 })
    }

    const exist = await prisma.user.findUnique({ where: { email } })
    if (exist) {
      return NextResponse.json({ error: 'อีเมลนี้ถูกใช้แล้ว' }, { status: 400 })
    }

    const hashed = await bcrypt.hash(password, 10)
    const [firstName, ...rest] = fullName.trim().split(' ')
    const lastName = rest.join(' ') || '-'

    const user = await prisma.user.create({
      data: {
        email,
        password: hashed,
        firstName,
        lastName,
        phone,
        role: UserRole.CUSTOMER,
        addresses: {
          create: {
            street: address.street,
            district: address.district,
            province: address.province,
            postalCode: address.postalCode,
            isDefault: true,
          },
        },
      },
    })

    return NextResponse.json({ success: true, userId: user.id })
  } catch (e) {
    console.error(e)
    return NextResponse.json(
      { error: 'สมัครสมาชิกไม่สำเร็จ' },
      { status: 500 }
    )
  }
}
