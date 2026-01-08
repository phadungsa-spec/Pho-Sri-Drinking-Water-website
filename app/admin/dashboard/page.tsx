'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Droplets, ShieldCheck, Users, Truck, Package, TrendingUp, LogOut, MoreHorizontal, DollarSign } from 'lucide-react'
import Link from 'next/link'

export default function AdminDashboard() {
  const [stats] = useState({
    totalOrders: 156,
    activeDrivers: 8,
    totalCustomers: 89,
    revenue: 45680,
    todayOrders: 24,
    pendingOrders: 12
  })

  const [orders] = useState([
    { id: 'ORD-001', customer: 'สมชาย ใจดี', driver: 'สมปอง', quantity: 12, status: 'in-transit', amount: 360 },
    { id: 'ORD-002', customer: 'สมหญิง รักดี', driver: '-', quantity: 6, status: 'pending', amount: 180 },
    { id: 'ORD-003', customer: 'สมศรี สบายดี', driver: 'สมหมาย', quantity: 18, status: 'delivered', amount: 540 },
    { id: 'ORD-004', customer: 'สมนึก ดีใจ', driver: 'สมปอง', quantity: 6, status: 'in-transit', amount: 180 },
    { id: 'ORD-005', customer: 'สมใจ สุขสันต์', driver: '-', quantity: 12, status: 'pending', amount: 360 },
  ])

  const [drivers] = useState([
    { id: 'DRV-001', name: 'สมปอง ขับรถ', phone: '089-111-1111', status: 'active', deliveries: 5, rating: 4.8 },
    { id: 'DRV-002', name: 'สมหมาย วิ่งเร็ว', phone: '089-222-2222', status: 'active', deliveries: 4, rating: 4.9 },
    { id: 'DRV-003', name: 'สมบูรณ์ ส่งไว', phone: '089-333-3333', status: 'offline', deliveries: 0, rating: 4.7 },
  ])

  const [customers] = useState([
    { id: 'CUST-001', name: 'สมชาย ใจดี', phone: '089-123-4567', orders: 12, totalSpent: 3600 },
    { id: 'CUST-002', name: 'สมหญิง รักดี', phone: '089-234-5678', orders: 8, totalSpent: 2400 },
    { id: 'CUST-003', name: 'สมศรี สบายดี', phone: '089-345-6789', orders: 15, totalSpent: 4500 },
  ])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <Badge className="bg-secondary text-secondary-foreground">จัดส่งแล้ว</Badge>
      case 'in-transit':
        return <Badge className="bg-primary text-primary-foreground">กำลังจัดส่ง</Badge>
      case 'pending':
        return <Badge variant="outline">รอดำเนินการ</Badge>
      case 'active':
        return <Badge className="bg-secondary text-secondary-foreground">ออนไลน์</Badge>
      case 'offline':
        return <Badge variant="outline">ออฟไลน์</Badge>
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
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-accent-foreground" />
            </div>
            <span className="text-xl font-bold">น้ำดื่มโพธิ์ศรี - แอดมิน</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>ผู้ดูแลระบบ</span>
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
          <h1 className="text-3xl font-bold mb-2">Dashboard ผู้ดูแลระบบ</h1>
          <p className="text-muted-foreground">ภาพรวมและการจัดการระบบทั้งหมด</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">ยอดขายเดือนนี้</p>
                  <p className="text-3xl font-bold">{stats.revenue.toLocaleString()} ฿</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-secondary" />
                    <span className="text-xs text-secondary">+12.5%</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">ออเดอร์ทั้งหมด</p>
                  <p className="text-3xl font-bold">{stats.totalOrders}</p>
                  <p className="text-xs text-muted-foreground mt-1">วันนี้ {stats.todayOrders} รายการ</p>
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
                  <p className="text-sm text-muted-foreground mb-1">คนขับ</p>
                  <p className="text-3xl font-bold">{stats.activeDrivers}</p>
                  <p className="text-xs text-muted-foreground mt-1">ออนไลน์ {stats.activeDrivers - 1} คน</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">ลูกค้า</p>
                  <p className="text-3xl font-bold">{stats.totalCustomers}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-secondary" />
                    <span className="text-xs text-secondary">+8 คนใหม่</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <CardTitle>จัดการระบบ</CardTitle>
            <CardDescription>ดูและจัดการออเดอร์ คนขับ และลูกค้า</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="orders" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="orders">
                  <Package className="w-4 h-4 mr-2" />
                  ออเดอร์
                </TabsTrigger>
                <TabsTrigger value="drivers">
                  <Truck className="w-4 h-4 mr-2" />
                  คนขับ
                </TabsTrigger>
                <TabsTrigger value="customers">
                  <Users className="w-4 h-4 mr-2" />
                  ลูกค้า
                </TabsTrigger>
              </TabsList>

              {/* Orders Tab */}
              <TabsContent value="orders">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">รายการออเดอร์</h3>
                    <Button size="sm">+ เพิ่มออเดอร์</Button>
                  </div>
                  <div className="border rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>รหัส</TableHead>
                          <TableHead>ลูกค้า</TableHead>
                          <TableHead>คนขับ</TableHead>
                          <TableHead>จำนวน</TableHead>
                          <TableHead>สถานะ</TableHead>
                          <TableHead>ยอดเงิน</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {orders.map((order) => (
                          <TableRow key={order.id}>
                            <TableCell className="font-medium">{order.id}</TableCell>
                            <TableCell>{order.customer}</TableCell>
                            <TableCell>{order.driver}</TableCell>
                            <TableCell>{order.quantity} ขวด</TableCell>
                            <TableCell>{getStatusBadge(order.status)}</TableCell>
                            <TableCell className="font-semibold">{order.amount} ฿</TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </TabsContent>

              {/* Drivers Tab */}
              <TabsContent value="drivers">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">รายชื่อคนขับ</h3>
                    <Button size="sm">+ เพิ่มคนขับ</Button>
                  </div>
                  <div className="border rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>รหัส</TableHead>
                          <TableHead>ชื่อ</TableHead>
                          <TableHead>เบอร์โทร</TableHead>
                          <TableHead>สถานะ</TableHead>
                          <TableHead>งานวันนี้</TableHead>
                          <TableHead>คะแนน</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {drivers.map((driver) => (
                          <TableRow key={driver.id}>
                            <TableCell className="font-medium">{driver.id}</TableCell>
                            <TableCell>{driver.name}</TableCell>
                            <TableCell>{driver.phone}</TableCell>
                            <TableCell>{getStatusBadge(driver.status)}</TableCell>
                            <TableCell>{driver.deliveries} งาน</TableCell>
                            <TableCell>⭐ {driver.rating}</TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </TabsContent>

              {/* Customers Tab */}
              <TabsContent value="customers">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">รายชื่อลูกค้า</h3>
                    <Button size="sm">+ เพิ่มลูกค้า</Button>
                  </div>
                  <div className="border rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>รหัส</TableHead>
                          <TableHead>ชื่อ</TableHead>
                          <TableHead>เบอร์โทร</TableHead>
                          <TableHead>ออเดอร์ทั้งหมด</TableHead>
                          <TableHead>ยอดซื้อทั้งหมด</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {customers.map((customer) => (
                          <TableRow key={customer.id}>
                            <TableCell className="font-medium">{customer.id}</TableCell>
                            <TableCell>{customer.name}</TableCell>
                            <TableCell>{customer.phone}</TableCell>
                            <TableCell>{customer.orders} รายการ</TableCell>
                            <TableCell className="font-semibold">{customer.totalSpent.toLocaleString()} ฿</TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
