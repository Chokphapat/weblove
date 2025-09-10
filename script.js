

document.addEventListener('DOMContentLoaded', function() {
    const loader = document.getElementById('loader');
    const contentContainer = document.getElementById('content');
    const messageText = document.getElementById('messageText');
    const messageImage = document.getElementById('messageImage');
    const finalButton = document.getElementById('finalButton');

    // --- โครงสร้างข้อมูลที่ปรับปรุงแล้ว ---
    // เราจะใช้ property `text` และ `image` เพื่อความยืดหยุ่น
    const storyItems = [
        { text: "สวัสดีครับ" },
        { text: "วันนี้อากาศดีจังเลยเนอะ" },
        { image: "https://i.pinimg.com/736x/44/6c/b4/446cb45419b4ef1fae86936c856fab9f.jpg" },

        { text: "ไหนๆ วันนี้ก็เป็นวันที่อากาศดี" },
        {
            text: "ค..คือว่ามีอะไรจะให้",
            image: "https://i.pinimg.com/736x/4b/56/8e/4b568e5828d82673f113c90ecec6b788.jpg"
        },
        { text: "เอ่อ.. คือว่า" },
        { 
            text: "อ่ะ..นี่ครับ" ,
            image: "https://i.pinimg.com/736x/ee/fb/ef/eefbef3b5c4823a26374a64a91c1df25.jpg" },
        { text: "ขอให้มีความสุขนะครับ" },
        { text: "< 3" }
    ];
    let itemIndex = 0;


    function hideAllContent() {
        messageText.style.opacity = '0';
        messageImage.style.opacity = '0';

        // หน่วงเวลาเล็กน้อยก่อนเพิ่มคลาส hidden เพื่อให้ transition opacity ทำงานเสร็จก่อน
        setTimeout(() => {
            messageText.classList.add('hidden');
            messageImage.classList.add('hidden');
        }, 800); // ตรงกับเวลา transition ใน CSS
    }


    function showNextItem() {
        // ซ่อนทุกอย่างก่อนจะแสดงรายการใหม่
        hideAllContent();

        // ตรวจสอบว่ายังมีรายการเหลือในลิสต์หรือไม่
        if (itemIndex < storyItems.length) {
            const currentItem = storyItems[itemIndex];
            const displayDuration = 2500; // เวลาที่แต่ละรายการจะแสดงค้างไว้

            setTimeout(() => { // หน่วงเวลาให้การซ่อน (hideAllContent) เสร็จสมบูรณ์
                // --- ตรรกะการแสดงผลที่แก้ไขใหม่ ---

                // 1. เช็คว่ามีข้อความหรือไม่
                if (currentItem.text) {
                    messageText.textContent = currentItem.text;
                    messageText.classList.remove('hidden');
                    messageText.style.opacity = '1';
                } else {
                    // ถ้าไม่มีข้อความ ก็เคลียร์ข้อความเก่าทิ้งไปเลย
                    messageText.textContent = '';
                }

                // 2. เช็คว่ามีรูปภาพหรือไม่ (เช็คแยกกัน)
                if (currentItem.image) {
                    messageImage.src = currentItem.image;
                    messageImage.classList.remove('hidden');
                    messageImage.style.opacity = '1';
                }

                // หน่วงเวลาให้คนดู/อ่าน
                setTimeout(() => {
                    itemIndex++;
                    showNextItem(); // เรียกฟังก์ชันตัวเองเพื่อแสดงรายการถัดไป
                }, displayDuration);

            }, 800); // 800ms คือเวลา transition ของ opacity ใน CSS

        } else {
            // ถ้าแสดงครบทุกรายการแล้ว ให้แสดงปุ่ม
            hideAllContent();
            finalButton.classList.remove('hidden');
            setTimeout(() => {
              finalButton.style.opacity = '1';
            }, 100);
        }
    }

    // --- ส่วนควบคุม Loader (เหมือนเดิม) ---
    setTimeout(function() {
        loader.style.opacity = '0';

        setTimeout(function() {
            loader.style.display = 'none';
            contentContainer.style.opacity = '1';
            setTimeout(showNextItem, 500);

        }, 500);

    }, 4000);
    finalButton.addEventListener('click', function() {
        Swal.fire({
            title: 'For You!', // ข้อความหัวเรื่องของป็อปอัพ
            imageUrl: 'https://i.pinimg.com/originals/c3/35/53/c33553a6442d05f4eeea7b000e9d4245.gif', // URL ของรูปภาพ GIF
            imageWidth: 500,  // กำหนดความกว้างของรูปภาพ
            imageAlt: 'A special gif for you', // ข้อความอธิบายรูปภาพ (สำหรับ SEO)
            background: '#fad8f2', // เปลี่ยนสีพื้นหลังของป็อปอัพให้เข้ากับธีม
            confirmButtonText: 'ปิด', // เปลี่ยนข้อความบนปุ่ม
            confirmButtonColor: '#e91e63' // เปลี่ยนสีปุ่ม
        });
    });
});