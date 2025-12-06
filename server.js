const express = require('express');
const cors = require('cors');
const app = express();

// เปิดให้ Frontend เข้าถึงได้ และอ่าน JSON ได้
app.use(cors());
app.use(express.json());

// ฟังก์ชันคำนวณเกณฑ์ (เขียนแยกออกมาให้อ่านง่าย)
function getBMIStatus(bmi) {
    if (bmi < 18.5) return { text: "น้ำหนักน้อย / ผอม", color: "#3498db" };
    if (bmi < 23.0) return { text: "ปกติ (สุขภาพดี)", color: "#2ecc71" };
    if (bmi < 25.0) return { text: "ท้วม / โรคอ้วนระดับ 1", color: "#f1c40f" };
    if (bmi < 30.0) return { text: "อ้วน / โรคอ้วนระดับ 2", color: "#e67e22" };
    return { text: "อ้วนมาก / โรคอ้วนระดับ 3", color: "#e74c3c" };
}

// จุดรับข้อมูล (API)
app.post('/calculate', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);
    const unit = req.body.unit;

    // เช็คก่อนว่าส่งตัวเลขมาจริงไหม
    if (!weight || !height) {
        return res.status(400).json({ error: "กรุณากรอกตัวเลขให้ครบ" });
    }

    console.log(`ได้รับค่า: น้ำหนัก ${weight}, สูง ${height} ${unit}`);

    // แปลงหน่วย ถ้าเป็น cm ให้หาร 100
    let heightInMeters = height;
    if (unit === 'cm') {
        heightInMeters = height / 100;
    }

    // สูตรคำนวณ BMI
    const bmi = weight / (heightInMeters * heightInMeters);
    const status = getBMIStatus(bmi);

    // ส่งผลลัพธ์กลับไป
    res.json({
        bmi: bmi.toFixed(2),
        status: status.text,
        color: status.color
    });
});

// เริ่มรัน Server ที่ Port 3000
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server กำลังทำงานที่ http://localhost:${PORT}`);
    console.log("พร้อมรับคำสั่งแล้วครับ...");
});