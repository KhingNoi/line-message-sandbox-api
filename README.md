# line-message-sandbox-api

## สารบัญ

- [สิ่งที่ต้องมีก่อน run project](#สิ่งที่ต้องมีก่อน-run-project)
- [Setup ngrok](#setup-ngrok)
  - [1. Download ngrok ลงเครื่อง](#1-download-ngrok-ลงเครื่อง)
  - [2. สมัคร account และ copy authtoken](#2-สมัคร-account-และ-copy-authtoken)
- [การตั้งค่า Line Message API](#การตั้งค่า-line-message-api)
  - [สิ่งที่ต้องมี](#สิ่งที่ต้องมี)
  - [ขั้นตอนการตั้งค่า](#ขั้นตอนการตั้งค่า)
- [Step by Step](#step-by-step)
  - [1. Clone project](#1-clone-project)
  - [2. Install node modules](#2-install-node-modules)
  - [3. Run development server](#3-run-development-server)
  - [4. Run ngrok](#4-run-ngrok)
  - [5. Copy public URL](#5-copy-public-url)

## สิ่งที่ต้องมีก่อน run project

1. Node.js
2. Version control (ใน readme: based on npm)
3. ngrok

## Setup ngrok

### 1. Download ngrok ลงเครื่อง

ตัวอย่าง: Mac ที่มี homebrew

```bash
brew install ngrok
```

### 2. สมัคร account และ copy authtoken

- ไปที่ https://ngrok.com สมัคร account
- Copy authtoken แล้ว run:

```bash
ngrok config add-authtoken <your_token>
```

> **Note:** สามารถ copy คำสั่งจาก web ได้เลย

## การตั้งค่า Line Message API

เพื่อ integrate กับ msg-sandbox-api

### สิ่งที่ต้องมี

- Line OA account
- Line Business ID

### ขั้นตอนการตั้งค่า

1. **รับ LINE_CHANNEL_ACCESS_TOKEN**
   - เปิด Line OA Manager → ตั้งค่า → Messaging API หรือเข้าไปที่ LINE Developers Console
   - สร้าง provider แล้วเลือกเข้าไปใน provider
   - สร้างช่อง (channel) ใหม่โดยเลือก Messaging API
   - ในหน้าการตั้งค่า Messaging API หา **"Channel access token"** แล้วกด *Issue* (long-lived)
   - นำค่า token ที่ได้ไปใส่ในตัวแปร environment:
     ```
     LINE_CHANNEL_ACCESS_TOKEN=<your_token>
     ```

2. **รับ LINE_CHANNEL_SECRET**
   - ใน Line OA Manager → ตั้งค่า → Messaging API ให้ดูคำว่า **"ความลับแชนแนล"**
   - คัดลอกค่าแล้วใส่ในตัวแปร environment:
     ```
     LINE_CHANNEL_SECRET=<your_secret>
     ```

## Step by Step

### 1. Clone project

```bash
git clone <repository>
```

### 2. Install node modules

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

### 4. Run ngrok

ดูว่าเรา run ด้วย port อะไร (ใน env ตัวอย่างจะเป็น 3001)

```bash
ngrok http 3001
```

### 5. Copy public URL

จะได้ output ประมาณนี้:

```
Forwarding          https://xxxxxxxx.ngrok-free.dev -> http://localhost:3001
```

Copy URL แล้วเอาไปวางใน Line Message API:

```
https://xxxxxxxx.ngrok-free.dev
```
