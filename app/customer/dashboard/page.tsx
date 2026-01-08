'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Droplets, ShoppingCart, Package, Clock, MapPin, Phone, LogOut, User } from 'lucide-react'
import Link from 'next/link'

export default function CustomerDashboard() {
  const [orders] = useState([
    { id: '001', date: '15/01/2025', quantity: 6, status: 'delivered', total: 180 },
    { id: '002', date: '18/01/2025', quantity: 12, status: 'in-transit', total: 360 },
    { id: '003', date: '19/01/2025', quantity: 6, status: 'pending', total: 180 },
  ])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <Badge className="bg-secondary text-secondary-foreground">จัดส่งแล้ว</Badge>
      case 'in-transit':
        return <Badge className="bg-primary text-primary-foreground">กำลังจัดส่ง</Badge>
      case 'pending':
        return <Badge variant="outline">รอดำเนินการ</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Droplets className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">น้ำดื่มโพธิ์ศรี</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <User className="w-4 h-4" />
              <span>สมชาย ใจดี</span>
            </div>
            <Link href="/login">
              <Button variant="ghost" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                ออกจากระบบ
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">ยินดีต้อนรับ, สมชาย</h1>
          <p className="text-muted-foreground">จัดการคำสั่งซื้อและติดตามการจัดส่งของคุณ</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">คำสั่งซื้อทั้งหมด</p>
                  <p className="text-3xl font-bold">12</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">กำลังจัดส่ง</p>
                  <p className="text-3xl font-bold">1</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Package className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">ยอดเงินเดือนนี้</p>
                  <p className="text-3xl font-bold">720 ฿</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Droplets className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Orders List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>คำสั่งซื้อล่าสุด</CardTitle>
                <CardDescription>รายการคำสั่งซื้อและสถานะการจัดส่ง</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id}>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">คำสั่งซื้อ #{order.id}</p>
                            {getStatusBadge(order.status)}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{order.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Package className="w-4 h-4" />
                              <span>{order.quantity} ขวด</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{order.total} ฿</p>
                          <Button variant="link" size="sm" className="h-auto p-0">
                            ดูรายละเอียด
                          </Button>
                        </div>
                      </div>
                      <Separator className="mt-4" />
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4" variant="outline">
                  ดูคำสั่งซื้อทั้งหมด
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>สั่งน้ำด่วน</CardTitle>
                <CardDescription>เลือกจำนวนและสั่งเลย</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button className="h-20 flex-col gap-2">
                    <span className="text-2xl font-bold">6</span>
                    <span className="text-xs">ขวด</span>
                  </Button>
                  <Button className="h-20 flex-col gap-2">
                    <span className="text-2xl font-bold">12</span>
                    <span className="text-xs">ขวด</span>
                  </Button>
                  <Button className="h-20 flex-col gap-2">
                    <span className="text-2xl font-bold">18</span>
                    <span className="text-xs">ขวด</span>
                  </Button>
                  <Button className="h-20 flex-col gap-2" variant="outline">
                    <span className="text-lg font-bold">อื่นๆ</span>
                  </Button>
                </div>
                <Separator />
                <div className="space-y-2">
                  <p className="text-sm font-medium">ราคา: 30 ฿/ขวด</p>
                  <p className="text-xs text-muted-foreground">ส่งฟรีเมื่อสั่ง 6 ขวดขึ้นไป</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>ที่อยู่จัดส่ง</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">123/45 ถนนสุขุมวิท</p>
                    <p className="text-muted-foreground">แขวงคลองเตย เขตคลองเตย</p>
                    <p className="text-muted-foreground">กรุงเทพมหานคร 10110</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <p>089-123-4567</p>
                </div>
                <Button variant="outline" className="w-full" size="sm">
                  แก้ไขที่อยู่
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
