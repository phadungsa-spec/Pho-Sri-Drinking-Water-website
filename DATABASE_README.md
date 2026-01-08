# ฐานข้อมูลระบบน้ำดื่มโพธิ์ศรี (Pho Sri Drinking Water System)

## ภาพรวมระบบ (System Overview)

ระบบฐานข้อมูลสำหรับบริการจัดส่งน้ำดื่มที่ครอบคลุมการจัดการผู้ใช้หลายประเภท การสั่งซื้อ และการจัดส่ง

## โครงสร้างฐานข้อมูล (Database Schema)

### ตารางหลัก (Main Tables)

#### 1. User (ผู้ใช้)
- **ADMIN**: ผู้ดูแลระบบ
- **CUSTOMER**: ลูกค้า
- **DRIVER**: คนขับรถส่ง

#### 2. Address (ที่อยู่)
- ที่อยู่จัดส่งของลูกค้า
- รองรับพิกัด GPS (ละติจูด/ลองจิจูด)

#### 3. Product (สินค้า)
- รายการน้ำดื่มพร้อมราคาและสต็อก

#### 4. Order (คำสั่งซื้อ)
- สถานะ: PENDING, CONFIRMED, IN_TRANSIT, DELIVERED, CANCELLED

#### 5. OrderItem (รายการในคำสั่งซื้อ)
- รายละเอียดสินค้าในแต่ละคำสั่งซื้อ

#### 6. Delivery (การจัดส่ง)
- เชื่อมโยงกับคำสั่งซื้อและคนขับรถ

#### 7. Payment (การชำระเงิน)
- สถานะ: PENDING, PAID, FAILED, REFUNDED

#### 8. SystemSetting (การตั้งค่าระบบ)
- การตั้งค่าต่างๆ ของระบบ

## การติดตั้งและตั้งค่า (Installation & Setup)

### 1. ติดตั้ง Dependencies
```bash
npm install prisma @prisma/client pg bcryptjs jsonwebtoken @types/bcryptjs @types/jsonwebtoken
```

### 2. ตั้งค่าฐานข้อมูล
สร้างฐานข้อมูล PostgreSQL และอัปเดตไฟล์ `.env`:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/pho_sri_water_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-here"
```

### 3. สร้างตารางฐานข้อมูล
```bash
npx prisma generate
npx prisma db push
```

### 4. เตรียมข้อมูลเริ่มต้น
```bash
npx tsx prisma/seed.ts
```

## API Endpoints

### Authentication (การยืนยันตัวตน)

#### POST `/api/auth/register`
สมัครสมาชิกใหม่
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "ชื่อ",
  "lastName": "นามสกุล",
  "phone": "0812345678",
  "role": "CUSTOMER"
}
```

#### POST `/api/auth/login`
เข้าสู่ระบบ
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Products (สินค้า)

#### GET `/api/products`
ดึงรายการสินค้าทั้งหมด

### Orders (คำสั่งซื้อ)

#### GET `/api/orders`
ดึงคำสั่งซื้อของผู้ใช้ (ต้องมี Token)
- Query parameters: `?status=PENDING`

#### POST `/api/orders`
สร้างคำสั่งซื้อใหม่ (ต้องมี Token)
```json
{
  "items": [
    {
      "productId": "water-6pack",
      "quantity": 2
    }
  ],
  "addressId": "address-uuid",
  "notes": "ส่งตอนเย็น",
  "scheduledDate": "2025-01-20T14:00:00Z"
}
```

## การใช้งาน Authentication

### การส่ง Token
```javascript
const response = await fetch('/api/orders', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})
```

## ฟีเจอร์หลัก (Key Features)

### สำหรับลูกค้า (Customer Features)
- ✅ สมัครสมาชิกและเข้าสู่ระบบ
- ✅ ดูและสั่งซื้อสินค้า
- ✅ ติดตามสถานะคำสั่งซื้อ
- ✅ จัดการที่อยู่จัดส่ง
- ✅ ดูประวัติการสั่งซื้อ

### สำหรับคนขับรถ (Driver Features)
- ✅ เข้าสู่ระบบด้วยบัญชีคนขับ
- ✅ ดูรายการจัดส่งที่ได้รับมอบหมาย
- ✅ อัปเดตสถานะการจัดส่ง

### สำหรับผู้ดูแลระบบ (Admin Features)
- ✅ จัดการผู้ใช้ทั้งหมด
- ✅ จัดการสินค้าและสต็อก
- ✅ ดูรายงานคำสั่งซื้อ
- ✅ จัดการการจัดส่ง

## การตั้งค่าระบบ (System Settings)

ระบบรองรับการตั้งค่าต่างๆ ผ่านตาราง `SystemSetting`:

- `delivery_fee`: ค่าจัดส่ง (บาท)
- `free_delivery_threshold`: จำนวนขวดที่ได้จัดส่งฟรี
- `price_per_bottle`: ราคาต่อขวด (บาท)

## การพัฒนาเพิ่มเติม (Future Enhancements)

- [ ] ระบบแจ้งเตือนแบบเรียลไทม์
- [ ] การชำระเงินออนไลน์
- [ ] ระบบ GPS Tracking สำหรับการจัดส่ง
- [ ] รายงานและสถิติการขาย
- [ ] ระบบคูปองและส่วนลด
- [ ] แชทสนับสนุนลูกค้า

## การ Deploy

1. ตั้งค่า Environment Variables บน Server
2. รัน Database Migration
3. เตรียมข้อมูลเริ่มต้น
4. Build และ Deploy Application

---

**พัฒนาโดย**: ระบบน้ำดื่มโพธิ์ศรี
**วันที่**: ธันวาคม 2025
