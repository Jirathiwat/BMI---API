async function calculate() {
    // 1. ดึงค่าจากหน้าเว็บ
    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;
    const unit = document.getElementById('unit').value;
    
    // 2. ตรวจสอบว่ากรอกครบไหม
    if (weight === "" || height === "") {
        alert("พี่ครับ! กรอกตัวเลขให้ครบก่อนนะครับ");
        return;
    }

    const button = document.getElementById('btn-cal');
    button.innerText = "กำลังคิด...";
    button.disabled = true;

    try {
        // 3. ส่งข้อมูลไปที่ Server (Port 3001)
        const response = await fetch('http://localhost:3001/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                weight: weight, 
                height: height, 
                unit: unit 
            })
        });

        // 4. รับผลลัพธ์กลับมา
        const data = await response.json();

        // 5. เอาผลมาโชว์ที่หน้าเว็บ
        const resultBox = document.getElementById('result');
        resultBox.style.display = 'block'; // เปิดกล่องผลลัพธ์
        
        document.getElementById('bmi-value').innerText = data.bmi;
        document.getElementById('bmi-text').innerText = data.status;
        document.getElementById('bmi-text').style.color = data.color;

    } catch (err) {
        alert("เชื่อมต่อ Server ไม่ได้ (ลืมเปิด npm start หรือเปล่าครับ?)");
        console.error(err);
    } finally {
        button.innerText = "คำนวณทันที";
        button.disabled = false;
    }
}