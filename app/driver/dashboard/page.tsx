'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Droplets, Truck, Package, MapPin, Phone, LogOut, User, Navigation, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

export default function DriverDashboard() {
  const [deliveries] = useState([
    { 
      id: 'D001', 
      customer: 'สมชาย ใจดี', 
      address: '123/45 ถนนสุขุมวิท คลองเตย',
      phone: '089-123-4567',
      quantity: 12, 
      status: 'in-transit',
      time: '10:00 น.'
    },
    { 
      id: 'D002', 
      customer: 'สมหญิง รักดี', 
      address: '456/78 ถนนพระราม 4 คลองเตย',
      phone: '089-234-5678',
      quantity: 6, 
      status: 'pending',
      time: '11:30 น.'
    },
    { 
      id: 'D003', 
      customer: 'สมศรี สบายดี', 
      address: '789/12 ถนนเพชรบุรี ราชเทวี',
      phone: '089-345-6789',
      quantity: 18, 
      status: 'pending',
      time: '14:00 น.'
    },
  ])

  const [stats] = useState({
    todayDeliveries: 8,
    completed: 5,
    remaining: 3,
    totalBottles: 72
  })

  const handleStartDelivery = (id: string) => {
    alert(`เริ่มจัดส่ง ${id}`)
  }

  const handleCompleteDelivery = (id: string) => {
    alert(`จัดส่งเสร็จสิ้น ${id}`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
              <Truck className="w-6 h-6 text-secondary-foreground" />
            </div>
            <span className="text-xl font-bold">น้ำดื่มโพธิ์ศรี - คนขับ</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <User className="w-4 h-4" />
              <span>สมปอง ขับรถ</span>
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
          <h1 className="text-3xl font-bold mb-2">สวัสดี, สมปอง</h1>
          <p className="text-muted-foreground">งานจัดส่งวันนี้ของคุณ</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">งานวันนี้</p>
                  <p className="text-3xl font-bold">{stats.todayDeliveries}</p>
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
                  <p className="text-sm text-muted-foreground mb-1">จัดส่งแล้ว</p>
                  <p className="text-3xl font-bold text-secondary">{stats.completed}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">คงเหลือ</p>
                  <p className="text-3xl font-bold text-primary">{stats.remaining}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">ขวดทั้งหมด</p>
                  <p className="text-3xl font-bold">{stats.totalBottles}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Droplets className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Delivery List */}
        <Card>
          <CardHeader>
            <CardTitle>รายการจัดส่งวันนี้</CardTitle>
            <CardDescription>จัดส่งตามลำดับเวลา</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {deliveries.map((delivery) => (
                <Card key={delivery.id} className="border-2">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <p className="font-bold text-lg">{delivery.customer}</p>
                            {delivery.status === 'in-transit' ? (
                              <Badge className="bg-primary text-primary-foreground">กำลังจัดส่ง</Badge>
                            ) : (
                              <Badge variant="outline">รอจัดส่ง</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">รหัส: {delivery.id}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">เวลา</p>
                          <p className="font-bold">{delivery.time}</p>
                        </div>
                      </div>

                      <Separator />

                      {/* Details */}
                      <div className="space-y-3">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground mt-1" />
                          <div>
                            <p className="text-sm font-medium">{delivery.address}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          <p className="text-sm">{delivery.phone}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4 text-muted-foreground" />
                          <p className="text-sm font-medium">{delivery.quantity} ขวด</p>
                        </div>
                      </div>

                      <Separator />

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          className="flex-1"
                          onClick={() => window.open(`https://maps.google.com/?q=${delivery.address}`, '_blank')}
                        >
                          <Navigation className="w-4 h-4 mr-2" />
                          เปิดแผนที่
                        </Button>
                        {delivery.status === 'pending' ? (
                          <Button 
                            className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                            onClick={() => handleStartDelivery(delivery.id)}
                          >
                            <Truck className="w-4 h-4 mr-2" />
                            เริ่มจัดส่ง
                          </Button>
                        ) : (
                          <Button 
                            className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                            onClick={() => handleCompleteDelivery(delivery.id)}
                          >
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            เสร็จสิ้น
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
