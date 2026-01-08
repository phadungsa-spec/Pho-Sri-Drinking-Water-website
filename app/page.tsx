import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Droplets, Truck, Shield, Clock, MapPin, Phone } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Droplets className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">น้ำดื่มโพธิ์ศรี</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">
              บริการ
            </Link>
            <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">
              เกี่ยวกับเรา
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              ติดต่อ
            </Link>
          </nav>

          <Link href="/login">
            <Button>เข้าสู่ระบบ</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                น้ำดื่มคุณภาพ{' '}
                <span className="text-primary">ส่งตรงถึงบ้าน</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                บริการจัดส่งน้ำดื่มสะอาด ปลอดภัย คุณภาพมาตรฐาน พร้อมส่งถึงมือคุณ
                ตรงเวลา ด้วยทีมงานมืออาชีพ
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/login">
                  <Button size="lg" className="w-full sm:w-auto">
                    สั่งน้ำเลย
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  ดูรายละเอียด
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-accent/20 flex items-center justify-center">
                <img
                  src="/water-bottles-delivery-service.jpg"
                  alt="น้ำดื่มโพธิ์ศรี"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              ทำไมต้องเลือกเรา
            </h2>
            <p className="text-muted-foreground text-lg text-balance">
              บริการครบวงจร ใส่ใจทุกรายละเอียด
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Droplets className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">น้ำดื่มคุณภาพ</h3>
                <p className="text-muted-foreground leading-relaxed">
                  ผ่านมาตรฐาน อย. น้ำสะอาด ปลอดภัย
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">บริการจัดส่ง</h3>
                <p className="text-muted-foreground leading-relaxed">
                  ส่งทั่วเมือง รวดเร็ว ตรงเวลา
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">มาตรฐานที่ดี</h3>
                <p className="text-muted-foreground leading-relaxed">
                  ตรวจสอบคุณภาพอย่างเข้มงวด
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">สั่งง่าย ได้เร็ว</h3>
                <p className="text-muted-foreground leading-relaxed">
                  สั่งออนไลน์ รับภายในวันเดียว
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            พร้อมให้บริการคุณแล้ววันนี้
          </h2>
          <p className="text-lg mb-8 opacity-90 text-balance max-w-2xl mx-auto">
            เริ่มสั่งน้ำดื่มคุณภาพ ส่งตรงถึงบ้าน ง่ายๆ เพียงไม่กี่คลิก
          </p>
          <Link href="/login">
            <Button size="lg" variant="secondary">
              สั่งน้ำตอนนี้
            </Button>
          </Link>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                ติดต่อเรา
              </h2>
              <p className="text-muted-foreground text-lg text-balance">
                ยินดีให้บริการและตอบคำถามทุกข้อสงสัย
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">โทรศัพท์</h3>
                  <p className="text-muted-foreground">095-212-5599</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold mb-2">ที่อยู่</h3>
                  <Link
                    href="https://www.google.com/maps?q=16.14072222,103.43027778"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    บ้านหมี่ ถ.แจ้งสนิท ตำบลเขวา จังหวัดมหาสารคาม
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">เวลาทำการ</h3>
                  <p className="text-muted-foreground">จันทร์-อาทิตย์ 8:00-17:00</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold">น้ำดื่มโพธิ์ศรี</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                บริการจัดส่งน้ำดื่มคุณภาพ ส่งตรงถึงบ้าน
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">เมนู</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#services" className="hover:text-primary transition-colors">บริการ</Link></li>
                <li><Link href="#about" className="hover:text-primary transition-colors">เกี่ยวกับเรา</Link></li>
                <li><Link href="#contact" className="hover:text-primary transition-colors">ติดต่อ</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">สำหรับพนักงาน</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/login" className="hover:text-primary transition-colors">เข้าสู่ระบบ</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">ติดตามเรา</h4>
              <p className="text-sm text-muted-foreground">
                <Link
                  href="https://www.facebook.com/khun.x.nanth.phothi.sri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Facebook
                </Link>
              </p>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 น้ำดื่มโพธิ์ศรี. สงวนลิขสิทธิ์.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
