document.addEventListener("DOMContentLoaded", function() {

    // 1. SISTEM SISTEM NAVIGATION UTAMA (SPA)
    const navLinks = document.querySelectorAll('.nav-link');
    const pageSections = document.querySelectorAll('.page-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Buang active class dari nav lama
            navLinks.forEach(item => item.classList.remove('active'));
            // Tambah active class pada nav baru
            this.classList.add('active');

            // Sembunyikan semua page section
            pageSections.forEach(section => section.classList.remove('active'));
            
            // Tunjukkan page section yang dipilih
            const targetPage = this.getAttribute('data-target');
            document.getElementById(targetPage).classList.add('active');

            // Reset sub-page jika kembali ke Home
            if(targetPage === 'home-page') {
                resetHomeView();
            }
        });
    });

    // 2. LOGIK 6 BOXES SUB-PAGES (HOME ARCHIVE 2025)
    const subButtons = document.querySelectorAll('.sub-btn');
    const mainHomeView = document.getElementById('main-home-view');
    const subPageContainer = document.getElementById('sub-page-container');
    const subSections = document.querySelectorAll('.sub-section');
    const backBtn = document.getElementById('back-to-home-btn');

    subButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetSub = this.getAttribute('data-sub');
            
            // Sembunyikan dashboard home utama
            mainHomeView.classList.add('hidden');
            // Tunjukkan bekas sub-page
            subPageContainer.classList.remove('hidden');
            
            // Sembunyikan sub-section yang lain dan paparkan yang dipilih
            subSections.forEach(sec => sec.classList.add('hidden'));
            document.getElementById(targetSub).classList.remove('hidden');
            
            // Skrol ke atas secara automatik
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
    });

    backBtn.addEventListener('click', resetHomeView);

    function resetHomeView() {
        subPageContainer.classList.add('hidden');
        subSections.forEach(sec => sec.classList.add('hidden'));
        mainHomeView.classList.remove('hidden');
    }

    // 3. LOGIK SLIDER / CAROUSEL PADA PAGE SCHEDULE
    let currentSlideNum = 1;
    const totalSlides = 4;
    const currentSlideTxt = document.getElementById('current-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    // Data simulasi untuk simpanan data poster per halaman slider
    const scheduleData = [
        {
            day: "TUESDAY 11.8",
            list: `<li><strong>12 PM</strong> ASHLEY@KAPAS <br>WATER THE PLANT <br>ZACHRIN JAAFARS <br>MAGLIFESTYLE</li>
                   <li><strong>3 PM</strong> NEONATE <br>ZAIMIZULKAFLI</li>
                   <li><strong>6 PM</strong> VIVO PRESENTS: KIT WOO</li>
                   <li><strong>9 PM</strong> TANGOO <br>MAARIMATA</li>`
        },
        {
            day: "WEDNESDAY 12.8",
            list: `<li><strong>3 PM</strong> L'ORÉAL PARIS: WALK YOUR WORTH</li>
                   <li><strong>5 PM</strong> FIZIWOO <br>EZZATI AMIRA <br>KHATREENA</li>
                   <li><strong>8 PM</strong> MIMPIKITA</li>`
        },
        {
            day: "THURSDAY 13.8",
            list: `<li><strong>2 PM</strong> ATELIER FITTON <br>FAIRUZ DAMDAN</li>
                   <li><strong>5 PM</strong> HATTA DOLMAT</li>
                   <li><strong>8 PM</strong> GRAND FINALE: BEHATI</li>`
        },
        {
            day: "FRIDAY 14.8 (CLOSING)",
            list: `<li><strong>8 PM</strong> AFTER PARTY & DESIGNER AWARDS</li>`
        }
    ];

    function updateSlide(direction) {
        if(direction === 'next') {
            currentSlideNum = currentSlideNum < totalSlides ? currentSlideNum + 1 : 1;
        } else if(direction === 'prev') {
            currentSlideNum = currentSlideNum > 1 ? currentSlideNum - 1 : totalSlides;
        }
        
        // Kemaskini nombor UI (Contoh: 1/4, 2/4)
        currentSlideTxt.innerText = currentSlideNum;
        
        // Tukar isi kandungan data kad mengikut indeks array
        const data = scheduleData[currentSlideNum - 1];
        document.querySelector('.day-tag').innerText = data.day;
        document.querySelector('.schedule-list').innerHTML = data.list;
    }

    nextBtn.addEventListener('click', () => updateSlide('next'));
    prevBtn.addEventListener('click', () => updateSlide('prev'));
});