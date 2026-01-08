'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Droplets, User, Truck, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (
      e: React.FormEvent<HTMLFormElement>,
      role: string
    ) => {
      e.preventDefault()
      setIsLoading(true)

      try {
        const formData = new FormData(e.currentTarget)
        const email = formData.get('email')
        const password = formData.get('password')

        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        })

        const data = await res.json()

        if (!res.ok) {
          alert(data.error || 'เข้าสู่ระบบไม่สำเร็จ')
          return
        }

        // ✅ เก็บ token
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))

        // ✅ redirect ตาม role จาก backend (ไม่พึ่ง tab)
        if (data.user.role === 'CUSTOMER') router.push('/customer/dashboard')
        if (data.user.role === 'DRIVER') router.push('/driver/dashboard')
        if (data.user.role === 'ADMIN') router.push('/admin/dashboard')
      } catch (err) {
        alert('เกิดข้อผิดพลาดในการเข้าสู่ระบบ')
      } finally {
        setIsLoading(false)
      }
    }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-muted/50 to-background p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
            <Droplets className="w-7 h-7 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold">น้ำดื่มโพธิ์ศรี</span>
        </Link>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">เข้าสู่ระบบ</CardTitle>
            <CardDescription>เลือกบทบาทของคุณเพื่อเข้าสู่ระบบ</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="customer" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="customer" className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">ลูกค้า</span>
                </TabsTrigger>
                <TabsTrigger value="driver" className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4" />
                  <span className="hidden sm:inline">คนขับ</span>
                </TabsTrigger>
                <TabsTrigger value="admin" className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="hidden sm:inline">แอดมิน</span>
                </TabsTrigger>
              </TabsList>

              {/* Customer */}
              <TabsContent value="customer">
                <form onSubmit={(e) => handleLogin(e, 'customer')} className="space-y-4">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-center font-semibold text-lg mb-4">เข้าสู่ระบบลูกค้า</h3>

                  <div className="space-y-2">
                    <Label htmlFor="customer-email">อีเมล</Label>
                    <Input
                      id="customer-email"
                      name="email"
                      type="email"
                      placeholder="customer@example.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customer-password">รหัสผ่าน</Label>
                    <Input
                      id="customer-password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground">
                    ยังไม่มีบัญชี?{' '}
                    <Link href="/register" className="text-primary hover:underline">
                      สมัครสมาชิก
                    </Link>
                  </p>
                </form>
              </TabsContent>

              {/* Driver */}
              <TabsContent value="driver">
                <form onSubmit={(e) => handleLogin(e, 'driver')} className="space-y-4">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                      <Truck className="w-8 h-8 text-secondary" />
                    </div>
                  </div>
                  <h3 className="text-center font-semibold text-lg mb-4">เข้าสู่ระบบคนขับ</h3>

                  <div className="space-y-2">
                    <Label htmlFor="driver-email">อีเมล</Label>
                    <Input
                      id="driver-email"
                      name="email"
                      type="email"
                      placeholder="driver@posri.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="driver-password">รหัสผ่าน</Label>
                    <Input
                      id="driver-password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground">
                    สำหรับพนักงานขับรถเท่านั้น
                  </p>
                </form>
              </TabsContent>

              {/* Admin */}
              <TabsContent value="admin">
                <form onSubmit={(e) => handleLogin(e, 'admin')} className="space-y-4">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <ShieldCheck className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-center font-semibold text-lg mb-4">เข้าสู่ระบบแอดมิน</h3>

                  <div className="space-y-2">
                    <Label htmlFor="admin-email">อีเมล</Label>
                    <Input
                      id="admin-email"
                      name="email"
                      type="email"
                      placeholder="admin@posri.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="admin-password">รหัสผ่าน</Label>
                    <Input
                      id="admin-password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground">
                    สำหรับผู้ดูแลระบบเท่านั้น
                  </p>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="mt-4 text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            ← กลับสู่หน้าหลัก
          </Link>
        </div>
      </div>
    </div>
  )
}
