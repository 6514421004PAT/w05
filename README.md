1. Prop (Properties)
คืออะไร: เปรียบเสมือน "พารามิเตอร์" ของฟังก์ชันที่ส่งจาก Component แม่ ไปยัง Component ลูก ข้อมูลจะไหลไปในทิศทางเดียว (Top-Down) และลูกไม่สามารถแก้ไขค่าที่แม่ส่งมาได้ (Read-only)

ใช้เมื่อไหร่: เมื่อต้องการส่งข้อมูลหรือฟังก์ชันเข้าไปใน Component เพื่อให้มันแสดงผลตามที่สั่ง

2. State (useState)
คืออะไร: คือ "หน่วยความจำ" ภายใน Component ใช้เก็บข้อมูลที่ เปลี่ยนแปลงได้ ตลอดเวลา เมื่อค่าใน State เปลี่ยน Next.js จะทำการวาดหน้าจอใหม่ (Re-render) เฉพาะส่วนนั้นทันที

ใช้เมื่อไหร่: ใช้เก็บค่าที่ผู้ใช้โต้ตอบ เช่น ค่าในช่อง Input, ยอดไลก์, หรือตัวนับเลข

3. Effect (useEffect)
คืออะไร: คือส่วนที่ใช้จัดการกับ "ผลกระทบข้างเคียง" (Side Effects) ซึ่งเป็นการทำงานที่อยู่นอกเหนือจากการวาดหน้าจอปกติ

ใช้เมื่อไหร่: ใช้สำหรับดึงข้อมูลจาก API, การตั้งเวลา (Timer), หรือการสั่งให้ทำบางอย่างเมื่อค่าใน State ตัวใดตัวหนึ่งเปลี่ยนไป
4. <โค้ดตัวอย่าง>
"use client";
import React, { useState, useEffect } from 'react';

// --- 1. ตัวอย่าง Prop (Component ลูก) ---
// สร้างหน้ากากรับข้อมูล (Interface) เพื่อกำหนดว่าลูกต้องรับอะไรจากแม่บ้าง
interface ChildProps {
  message: string;
}

const ChildComponent = ({ message }: ChildProps) => {
  return (
    <div style={{ padding: '10px', background: '#f0f0f0', borderRadius: '5px' }}>
      <p>ข้อความจาก Prop: <strong>{message}</strong></p>
    </div>
  );
};

// --- Component หลัก (แม่) ---
export default function W05Page() {
  // --- 2. ตัวอย่าง State ---
  // ประกาศตัวแปร count และฟังก์ชัน setCount สำหรับเปลี่ยนค่า เริ่มต้นที่ 0
  const [count, setCount] = useState(0);

  // --- 3. ตัวอย่าง Effect ---
  // สั่งให้ทำงานทุกครั้งที่ค่า 'count' เปลี่ยนแปลง
  useEffect(() => {
    if (count > 0) {
      console.log(`Effect: ตอนนี้ค่า State เปลี่ยนเป็น ${count} แล้ว`);
    }
    
    if (count === 5) {
      alert("ยินดีด้วย! คุณทดสอบ Effect สำเร็จเมื่อค่า State เท่ากับ 5");
    }
  }, [count]); // [count] คือ dependency สั่งให้เฝ้าดูตัวแปรนี้

  return (
    <div style={{ padding: '40px' }}>
      <h1>สรุปงานค้นคว้า w05</h1>
      <p>นักศึกษา: [ชื่อของคุณ] | รหัส: [รหัสของคุณ]</p>
      <hr />

      <h3>ส่วนที่ 1: การใช้งาน Prop</h3>
      <ChildComponent message="สวัสดีครับอาจารย์ ข้อมูลนี้ส่งมาจากแม่" />

      <h3>ส่วนที่ 2 & 3: การใช้งาน State และ Effect</h3>
      <p>ค่าปัจจุบันใน State: <strong>{count}</strong></p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ padding: '8px 16px', cursor: 'pointer' }}
      >
        กดเพื่อเปลี่ยน State
      </button>
    </div>
  );
}