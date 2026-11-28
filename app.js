// تنظیمات اولیه - بعداً این URL را با URL کلودفلر خودت جایگزین می‌کنی
const CLOUDFLARE_WORKER_URL = "https://your-worker.your-subdomain.workers.dev";

// انتخاب عناصر صفحه
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messagesArea = document.getElementById('messages-area'); // دقت کن در HTML نام درست را بگذاریم
const chatList = document.getElementById('chatList');

// شبیه‌سازی یک دیتابیس موقت برای تست (تا وقتی Cloudflare آماده نشده)
let messages = [
    { id: 1, text: "سلام! به آوا خوش آمدی.", type: "received", user: "سیستم" },
    { id: 2, text: "این یک پیام تست است.", type: "sent", user: "من" }
];

// تابع برای نمایش پیام‌ها در صفحه
function renderMessages() {
    // پاک کردن لیست فعلی برای جلوگیری از تکرار
    const messagesArea = document.getElementById('messagesArea'); 
    messagesArea.innerHTML = '';

    messages.forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', msg.type);
        msgDiv.textContent = msg.text;
        messagesArea.appendChild(msgDiv);
    });

    // اسکرول خودکار به آخرین پیام
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// تابع ارسال پیام
async function sendMessage() {
    const text = messageInput.value.trim();
    if (text === "") return;

    // ۱. اضافه کردن پیام به لیست محلی (برای سرعت بالا و تجربه کاربری بهتر)
    const newMessage = {
        id: Date.now(),
        text: text,
        type: "sent",
        user: "من"
    };
    messages.push(newMessage);
    renderMessages();
    messageInput.value = "";

    // ۲. فرستادن پیام به Cloudflare Worker (بخش اصلی امنیتی)
    try {
        console.log("در حال ارسال به سرور امن...");
        
        // این بخش در آینده با Worker واقعی کار می‌کند
        /*
        const response = await fetch(`${CLOUDFLARE_WORKER_URL}/send-message`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                text: text,
                timestamp: new Date().toISOString()
            })
        });
        const data = await response.json();
        console.log("پاسخ سرور:", data);
        */

        // برای فعلاً در حالت تست، یک پاسخ خودکار از طرف "آوا" می‌گیریم
        setTimeout(() => {
            messages.push({
                id: Date.now() + 1,
                text: "پیام شما دریافت شد! (در حال اتصال به دیتابیس...)",
                type: "received",
                user: "آوا"
            });
            renderMessages();
        }, 1000);

    } catch (error) {
        console.error("خطا در ارسال پیام:", error);
        alert("خطا در اتصال به سرور!");
    }
}

// گوش دادن به رویداد کلیک روی دکمه ارسال
sendBtn.addEventListener('click', sendMessage);

// گوش دادن به کلید Enter
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// اجرای اولیه برای نمایش پیام‌های تست
document.addEventListener('DOMContentLoaded', () => {
    renderMessages();
});
