// ==========================================
// MAIN APP JAVASCRIPT - EXTRACTED FROM INDEX.HTML
// ==========================================

// DATA CONFIGURATION
const wakafData = {
    '2024': 'Rp.400T',
    '2023': 'Rp.350T',
    '2022': 'Rp.300T',
    '2021': 'Rp.250T',
    '2020': 'Rp.200T'
};

// UTILITY FUNCTIONS
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });
    const dateString = now.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
    
    // Update header time and date
    const headerTimeElement = document.getElementById('headerTime');
    const headerDateElement = document.getElementById('headerDate');
    const footerTimeElement = document.getElementById('footerTime');
    
    if (headerTimeElement) {
        headerTimeElement.textContent = timeString;
    }
    if (headerDateElement) {
        headerDateElement.textContent = dateString;
    }
    if (footerTimeElement) {
        footerTimeElement.textContent = timeString;
    }
}

// NAVIGATION FUNCTIONS
function redirectToSatuWakafApp() {
    window.open('https://apps.satuwakaf.id', '_blank');
}

function navigateToPage(url) {
    window.location.href = url;
}

// Scroll to services section
function scrollToServices() {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
        servicesSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// FILTER FUNCTIONS
function updateWakafData() {
    const selectedYear = document.getElementById('yearFilter').value;
    const wakafAmountElement = document.getElementById('wakafAmount');
    
    if (wakafAmountElement && wakafData[selectedYear]) {
        wakafAmountElement.style.opacity = '0.5';
        
        setTimeout(() => {
            wakafAmountElement.textContent = wakafData[selectedYear];
            wakafAmountElement.style.opacity = '1';
            
            wakafAmountElement.style.transform = 'scale(1.05)';
            setTimeout(() => {
                wakafAmountElement.style.transform = 'scale(1)';
            }, 200);
        }, 300);
    }
}

// INFORMATION MODALS
function showDataWakaf() {
    alert('Data Wakaf:\n\nTotal Wakaf Nasional: Rp.400 Triliun\nPertumbuhan: +25% YoY\nNazhir Terdaftar: 1,245\nSebaran: 34 Provinsi\n\nFitur lengkap akan segera tersedia!');
}

function showProfilBWI() {
    alert('Profil Badan Wakaf Indonesia:\n\nLembaga negara yang mengelola wakaf nasional\nDidirikan: 2007\nVisi: Menjadi lembaga terpercaya dalam pengelolaan wakaf\nMisi: Memajukan dan mengembangkan perwakafan di Indonesia\n\nSelengkapnya akan tersedia di menu khusus!');
}

function showTataNaskah() {
    alert('Tata Naskah BWI:\n\nPanduan penulisan dan administrasi\nFormat surat resmi BWI\nProtokol komunikasi kelembagaan\nTemplate laporan dan dokumentasi\nStandar pengelolaan arsip\n\nAkses dokumen lengkap akan tersedia!');
}

function showBerita() {
    alert('Berita Wakaf Terkini:\n\nUpdate program wakaf nasional\nInovasi pengelolaan wakaf\nPerkembangan wakaf produktif\nPrestasi nazhir terbaik\nKebijakan terbaru BWI\n\nPortal berita lengkap segera hadir!');
}

function showLiterasi() {
    alert('Literasi Wakaf:\n\nPanduan dasar wakaf Islam\nMateri edukasi nazhir\nKajian hukum wakaf\nBest practices pengelolaan\nStudi kasus wakaf global\n\nPustaka digital akan segera tersedia!');
}

function showAllNazhir() {
    alert('Top 10 Nazhir Terpercaya:\n\n1. Badan Wakaf Indonesia\n2. Yayasan Darul Hikam\n3. LAZNAS Al-Hikmah\n4. Rumah Zakat\n5. PKPU Human Initiative\n6. Dompet Dhuafa\n7. Baitul Mal Hidayatullah\n8. Yayasan Dana Sosial Al-Falah\n9. LAZNAS BSM Umat\n10. Aksi Cepat Tanggap\n\nDetail lengkap akan tersedia di portal nazhir!');
}

// MOBILE MENU
function toggleMobileMenu() {
    const overlay = document.getElementById('mobileNavOverlay');
    const toggle = document.querySelector('.mobile-menu-toggle');
    const body = document.body;
    
    if (overlay.classList.contains('active')) {
        overlay.classList.remove('active');
        toggle.classList.remove('active');
        body.style.overflow = '';
    } else {
        overlay.classList.add('active');
        toggle.classList.add('active');
        body.style.overflow = 'hidden';
    }
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Start time update
    updateTime();
    setInterval(updateTime, 60000);

    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }

    // Service card animations
    document.querySelectorAll('.service-item').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    
                    // Close mobile menu if open
                    const overlay = document.getElementById('mobileNavOverlay');
                    if (overlay && overlay.classList.contains('active')) {
                        toggleMobileMenu();
                    }
                }
            }
        });
    });

    // Mobile navigation links smooth scrolling
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    toggleMobileMenu(); // Close mobile menu
                }
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        const overlay = document.getElementById('mobileNavOverlay');
        const toggle = document.querySelector('.mobile-menu-toggle');
        const mobileContent = document.querySelector('.mobile-nav-content');
        
        if (overlay && overlay.classList.contains('active') && 
            !mobileContent.contains(e.target) && 
            !toggle.contains(e.target)) {
            toggleMobileMenu();
        }
    });

    // Stat box animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Apply animation to stat boxes
    document.querySelectorAll('.stat-box').forEach((box, index) => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(30px)';
        box.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(box);
    });
    
    // Apply animation to service items
    document.querySelectorAll('.service-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(item);
    });
});

// TOP NAZHIR FUNCTIONS
function showAllNazhir() {
    alert('Daftar Lengkap Nazhir Terdepan:\n\nFitur ini akan menampilkan seluruh nazhir terdaftar BWI dengan detail lengkap:\n\n• Profil organisasi\n• Portofolio program\n• Transparansi keuangan\n• Rating kinerja\n• Kontak langsung\n\nSegera hadir di platform SuperApps BWI!\n\nKunjungi bwi.go.id untuk informasi terkini.');
}

// BERITA FUNCTIONS
function showAllNews() {
    alert('Portal Berita Lengkap BWI:\n\nAkses berita terkini seputar wakaf Indonesia:\n\n• Berita terbaru BWI\n• Update program wakaf\n• Laporan kegiatan\n• Press release resmi\n• Artikel edukasi wakaf\n• Liputan event nasional\n\nKunjungi www.bwi.go.id/category/berita untuk berita terlengkap!');
}

// CTA WAKAF FUNCTIONS
function startWakaf() {
    alert('Mulai Perjalanan Wakaf Anda!\n\nPilih cara berwakaf yang sesuai:\n\n💰 Wakaf Uang\n• Mulai dari Rp 50.000\n• Fleksibel dan mudah\n• Transparansi penuh\n\n🏢 Wakaf Produktif\n• Investasi jangka panjang\n• Manfaat berkelanjutan\n• ROI yang terukur\n\n🎓 Wakaf Pendidikan\n• Beasiswa untuk anak bangsa\n• Fasilitas pendidikan\n• Akses pendidikan berkualitas\n\nSilakan kunjungi satuwakaf.id untuk memulai!');
}

function learnMoreWakaf() {
    alert('Pelajari Lebih Lanjut tentang Wakaf:\n\n📖 Panduan Wakaf\n• Konsep dasar wakaf dalam Islam\n• Jenis-jenis wakaf produktif\n• Cara kerja pengelolaan aset\n• Transparansi dan akuntabilitas\n\n📊 Laporan Dampak\n• Statistik wakaf nasional\n• Success stories\n• Testimoni pewakaf\n• Visualisasi manfaat\n\n🎯 Program Wakaf\n• Wakaf pendidikan\n• Wakaf kesehatan\n• Wakaf ekonomi produktif\n• Wakaf infrastruktur\n\nInfo lengkap di www.bwi.go.id');
}