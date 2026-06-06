const translations = {
    ar: {
        home: "الرئيسية", services: "الخدمات", work: "الأعمال", support: "الدعم",
        heroTitle: "أكبر خدمة إنقاذ في مصر <br> <span>الأمان على الطريق</span>",
        heroDesc: "نحن لسنا مجرد تطبيق، نحن رفيقك الدائم في الأزمات.",
        rescueBtn: "انقذني الآن", login: "دخول",
        locSuccess: "✅ تم تحديد موقعك! فريق RM في طريقه إليك.",
        locError: "❌ عذراً، يجب تفعيل الـ GPS للوصول إليك.",
        locLoading: "جاري تحديد موقعك..."
    },
    en: {
        home: "Home", services: "Services", work: "Portfolio", support: "Support",
        heroTitle: "Egypt's Premier Rescue <br> <span>Safety on the Road</span>",
        heroDesc: "Not just an app, we are your road safety partner.",
        rescueBtn: "Rescue Me Now", login: "Login",
        locSuccess: "✅ Location received! RM team is on the way.",
        locError: "❌ Sorry, GPS access is required.",
        locLoading: "Locating you..."
    }
};

// 1. تبديل الثيم
document.getElementById('themeToggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    this.innerHTML = document.body.classList.contains('dark-theme') ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// 2. تبديل اللغة
const langToggle = document.getElementById('langToggle');
langToggle.addEventListener('click', () => {
    const isEn = document.body.classList.toggle('ltr');
    document.body.setAttribute('dir', isEn ? 'ltr' : 'rtl');
    langToggle.innerText = isEn ? 'AR' : 'EN';
    const lang = isEn ? 'en' : 'ar';
    updateTexts(lang);
});

function updateTexts(lang) {
    document.querySelector('[data-key="home"]').innerHTML = `<i class="fas fa-house-chimney"></i> ${translations[lang].home}`;
    document.querySelector('[data-key="services"]').innerHTML = `<i class="fas fa-gears"></i> ${translations[lang].services}`;
    document.querySelector('[data-key="work"]').innerHTML = `<i class="fas fa-briefcase"></i> ${translations[lang].work}`;
    document.querySelector('[data-key="support"]').innerHTML = `<i class="fas fa-headset"></i> ${translations[lang].support}`;
    document.getElementById('heroTitle').innerHTML = translations[lang].heroTitle;
    document.getElementById('heroDesc').innerText = translations[lang].heroDesc;
    document.querySelector('[data-key="rescueBtn"]').innerText = translations[lang].rescueBtn;
    document.querySelector('.btn-login').innerText = translations[lang].login;
}

// 3. المنيو
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.querySelector('i').classList.toggle('fa-bars-staggered');
    menuToggle.querySelector('i').classList.toggle('fa-xmark');
});

// 4. ميزة تحديد الموقع (Geolocation)
document.getElementById('rescueBtn').addEventListener('click', function() {
    const lang = document.body.classList.contains('ltr') ? 'en' : 'ar';
    const originalContent = this.innerHTML;
    
    this.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${translations[lang].locLoading}`;
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                console.log(`Location: ${lat}, ${lng}`); // هنا يمكنك إرسال البيانات لسيرفرك
                alert(translations[lang].locSuccess);
                this.innerHTML = originalContent;
            },
            () => {
                alert(translations[lang].locError);
                this.innerHTML = originalContent;
            }
        );
    } else {
        alert("Geolocation is not supported by your browser.");
        this.innerHTML = originalContent;
    }
});