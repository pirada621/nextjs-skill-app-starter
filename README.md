# Next.js Skill App Starter

เว็บร้านค้าและคอร์สเรียนภาษาไทย พร้อม skill `project-onboarding` สำหรับแนะนำโปรเจกต์ให้ developer ใหม่

**เทคโนโลยี:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 + shadcn/ui, Prisma 7 + MariaDB/MySQL, better-auth, Zustand

## การทำงานของโปรเจกต์

| ส่วน | การทำงาน |
|---|---|
| สินค้า | เซิร์ฟเวอร์ดึงข้อมูลจากตาราง `product` ผ่าน Prisma ส่วนรูปอยู่ใน `public/product-image/` |
| คอร์ส | ดึงจาก API ภายนอก `api.codingthailand.com` |
| สมัครและเข้าสู่ระบบ | ใช้ better-auth ด้วยอีเมลและรหัสผ่าน |
| ตะกร้า | ใช้ Zustand เก็บในเบราว์เซอร์ กดยืนยันแล้วล้างตะกร้า ยังไม่บันทึกคำสั่งซื้อ |

## โครงสร้าง

```
src/app/(front)/      หน้าเว็บหลัก: หน้าแรก สินค้า คอร์ส ตะกร้า
src/app/(auth)/       หน้า login และ signup
src/app/api/auth/     API ของระบบ login
src/components/       component ส่วนกลาง
src/lib/              prisma, auth, ตะกร้า
prisma/schema.prisma  โครงสร้างตาราง
.agents/skills/       skill project-onboarding
```

## การ Setup

ต้องมี Node.js 22+, npm และ MariaDB หรือ MySQL ที่เปิดทำงานอยู่

| ขั้นตอน | คำสั่ง | หมายเหตุ |
|---|---|---|
| 1. ติดตั้ง dependencies | `npm install` | |
| 2. สร้างฐานข้อมูล | `CREATE DATABASE ecommerce CHARACTER SET utf8mb4;` | รันใน MariaDB |
| 3. สร้าง env | `cp .env.example .env` | แก้ `DATABASE_URL` ให้ชี้ `ecommerce` และใส่ `BETTER_AUTH_SECRET` |
| 4. สร้าง Prisma Client | `npx prisma generate` | สร้างไว้ที่ `generated/prisma` |
| 5. สร้างตาราง | `npx prisma db push` | ได้ตาราง `product`, `user`, `session`, `account`, `verification` |
| 6. ใส่สินค้าตัวอย่าง | `npx prisma db execute --file .agents/skills/project-onboarding/assets/insert_data_example.sql` | รันครั้งเดียว ถ้ารันซ้ำสินค้าจะซ้ำ |
| 7. รันเว็บ | `npm run dev` | เปิด http://localhost:3000/product |

## ข้อควรระวัง

- ห้าม commit `.env` และ `.env.development` เพราะมีรหัสผ่าน
- `npx prisma db push` เปลี่ยนโครงสร้างฐานข้อมูล ถ้ามีข้อมูลสำคัญให้สำรองก่อน
- คำสั่ง `npx prisma` อ่านค่าจาก `.env` ไม่ได้อ่านจาก `.env.development`
- import Prisma Client จาก `generated/prisma/client` ไม่ใช่ `@prisma/client`
