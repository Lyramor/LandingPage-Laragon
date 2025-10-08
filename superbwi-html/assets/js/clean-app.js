// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function redirectToSatuWakafApp() {
    window.open('https://apps.satuwakaf.id', '_blank');
}

function navigateToPage(url) {
    window.location.href = url;
}

// ==========================================
// MOBILE MENU
// ==========================================

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const toggle = document.querySelector('.mobile-toggle');
    
    mobileMenu.classList.toggle('active');
    toggle.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const mobileMenu = document.getElementById('mobileMenu');
    const toggle = document.querySelector('.mobile-toggle');
    const mobileContent = document.querySelector('.mobile-content');
    
    if (mobileMenu.classList.contains('active') && 
        !mobileContent.contains(e.target) && 
        !toggle.contains(e.target)) {
        toggleMobileMenu();
    }
});

// ==========================================
// INFORMATION MODALS
// ==========================================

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

// ==========================================
// SMOOTH SCROLLING
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobileMenu');
                if (mobileMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
    
    // Service card hover effects
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Stat card animations on scroll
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
    
    // Apply animation to stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
    
    // Apply animation to service cards
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});