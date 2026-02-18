"use client";
import React, { useState, useEffect } from 'react';

// 1. ส่วนของ Prop
interface MyProp {
  text: string;
}
const ShowProp = ({ text }: MyProp) => (
  <div style={{ color: 'blue', marginBottom: '10px' }}>
    : {text}
  </div>
);

export default function W05Page() {
  // 2. ส่วนของ State
  const [count, setCount] = useState(0);

  // 3. ส่วนของ Effect
  useEffect(() => {
    if (count === 5) {
      alert("Effect ทำงาน: คลิกครบ 5 ครั้งแล้ว");
    }
  }, [count]);

  return (
    <div style={{ padding: '40px' }}>
      <h1>งานค้นคว้า w05: Prop, State, Effect</h1>
      <p>โดย นักศึกษา: [จักรพรรดิ์ ซิกระโทก] (รหัส: [6514421004])</p>
      <hr />

      <h3>1. Prop Example</h3>
      <ShowProp text="" />

      <h3>2. State </h3>
      <p>จำนวนการคลิก: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        คลิกเพิ่มค่า State
      </button>
      <p>(เมื่อคลิกถึง 5 ครั้ง Effect จะสั่งให้ Alert เด้งขึ้นมา)</p>
    </div>
  );
}