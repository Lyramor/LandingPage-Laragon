// ==========================================
// TENTANG BWI PAGE JAVASCRIPT
// ==========================================

// OFFICIAL WEBSITE NAVIGATION
function visitOfficialWebsite() {
    // Add loading animation
    const clickedButton = event.currentTarget;
    clickedButton.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        window.open('https://www.bwi.go.id', '_blank');
        clickedButton.style.transform = '';
    }, 150);
}

// BWI PLATFORMS NAVIGATION
function visitSatuWakaf() {
    const clickedButton = event.currentTarget;
    clickedButton.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        window.open('https://satuwakaf.id', '_blank');
        clickedButton.style.transform = '';
    }, 150);
}

function visitSIWAK() {
    const clickedButton = event.currentTarget;
    clickedButton.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        window.open('https://siwak.bwi.go.id', '_blank');
        clickedButton.style.transform = '';
    }, 150);
}

function visitMarketplace() {
    const clickedButton = event.currentTarget;
    clickedButton.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        window.open('https://marketplace.bwi.go.id', '_blank');
        clickedButton.style.transform = '';
    }, 150);
}

// SCROLL TO SECTION
function scrollToProfile() {
    const profileSection = document.getElementById('profile');
    if (profileSection) {
        profileSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// MOBILE MENU TOGGLE
function toggleMobileMenu() {
    const overlay = document.getElementById('mobileNavOverlay');
    const toggle = document.querySelector('.mobile-menu-toggle');
    const body = document.body;
    
    if (overlay && overlay.classList.contains('active')) {
        overlay.classList.remove('active');
        toggle.classList.remove('active');
        body.style.overflow = '';
    } else if (overlay) {
        overlay.classList.add('active');
        toggle.classList.add('active');
        body.style.overflow = 'hidden';
    }
}

// TIME UPDATE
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
    
    const headerTimeElement = document.getElementById('headerTime');
    const headerDateElement = document.getElementById('headerDate');
    
    if (headerTimeElement) {
        headerTimeElement.textContent = timeString;
    }
    if (headerDateElement) {
        headerDateElement.textContent = dateString;
    }
}

// BWI INFORMATION FUNCTIONS
function showBWIHistory() {
    alert('Sejarah BWI:\n\n2004: Dibentuk berdasarkan UU No. 41/2004\nLembaga Negara Independen\nAnggota diangkat Presiden RI\nFokus wakaf produktif\nMenjangkau seluruh Indonesia\nTransformasi wakaf tradisional ke modern\n\nKunjungi bwi.go.id untuk informasi lengkap!');
}

function showBWIStructure() {
    alert('Struktur Organisasi BWI:\n\nKetua BWI\n• Prof. Dr. Phil. H. Kamaruddin Amin, MA\n\nWakil Ketua\n• Bidang Pengembangan\n• Bidang Pengawasan\n\nAnggota BWI\n• Para ahli dan praktisi wakaf\n• Diangkat untuk masa jabatan 3 tahun\n• Dapat diperpanjang satu kali\n\nSelengkapnya di bwi.go.id');
}

function showBWIPrograms() {
    const programs = [
        'Edukasi & Literasi Wakaf',
        'Sertifikasi Nazhir',
        'Platform Digital Wakaf',
        'Riset & Publikasi',
        'Manajemen Aset Wakaf',
        'Konsultasi Wakaf',
        'Wakaf Produktif',
        'Wakaf Institusi'
    ];
    
    alert('Program Utama BWI:\n\n' + programs.join('\n') + '\n\nSemua program terintegrasi dalam SuperApps BWI\nAkses lengkap di bwi.go.id');
}

// BWI STATISTICS
function showBWIStatistics() {
    alert('Statistik BWI:\n\n50,000+ Lokasi Wakaf\n2,500+ Nazhir Tersertifikasi\n1 Triliun+ Potensi Wakaf/Tahun\n34 Provinsi Terjangkau\n1,000+ Nazhir Terlatih\nMultiple Digital Platform\n\nData terus berkembang seiring waktu\nUpdate terbaru di bwi.go.id');
}

// CONTACT BWI
function contactBWI(type = 'general') {
    const contacts = {
        general: {
            title: 'Kontak Umum BWI',
            info: 'info@bwi.go.id\n(021) 3929-2230\nJakarta, Indonesia\n\nWebsite: bwi.go.id\nJam Kerja: 08:00-17:00 (Sen-Jum)'
        },
        consultation: {
            title: 'Konsultasi BWI',
            info: 'konsultasi@bwi.go.id\n(021) 3929-2230 ext. 110\nWhatsApp tersedia\n\nLayanan konsultasi gratis\nBerbagai topik wakaf'
        },
        certification: {
            title: 'Sertifikasi BWI',
            info: 'sertifikasi@bwi.go.id\n(021) 3929-2230 ext. 120\nLPP & LSP BWI\n\nSertifikasi nazhir\nPelatihan profesional'
        }
    };
    
    const contact = contacts[type];
    alert(`${contact.title}:\n\n${contact.info}\n\nHubungi kami untuk informasi lebih lanjut!`);
}

// WAKAF CALCULATOR
function showWakafPotential() {
    const income = prompt('Masukkan penghasilan bulanan Anda (Rp):');
    if (income && !isNaN(income)) {
        const monthly = parseInt(income);
        const wakafSuggestion = Math.floor(monthly * 0.025); // 2.5% suggestion
        const yearly = wakafSuggestion * 12;
        
        alert(`Potensi Wakaf Anda:\n\nPenghasilan/bulan: Rp ${monthly.toLocaleString('id-ID')}\nSaran wakaf (2.5%): Rp ${wakafSuggestion.toLocaleString('id-ID')}/bulan\nPotensi/tahun: Rp ${yearly.toLocaleString('id-ID')}\n\n"Pasti Berkah, Ayo Berwakaf!"\n\nWakaf sekarang di satuwakaf.id`);
    }
}

// SEARCH FUNCTIONALITY
function searchBWIInfo() {
    const searchTerm = prompt('Cari informasi BWI:');
    if (searchTerm) {
        const keywords = searchTerm.toLowerCase();
        let result = '';
        
        if (keywords.includes('sejarah') || keywords.includes('history')) {
            result = 'Informasi Sejarah BWI ditemukan! BWI dibentuk tahun 2004 berdasarkan UU No. 41/2004.';
        } else if (keywords.includes('ketua') || keywords.includes('pimpinan')) {
            result = 'Ketua BWI saat ini: Prof. Dr. Phil. H. Kamaruddin Amin, MA (Periode 2022-2025)';
        } else if (keywords.includes('visi') || keywords.includes('misi')) {
            result = 'Visi: Lembaga terpercaya dalam mengembangkan wakaf produktif. Misi: Mengembangkan perwakafan di Indonesia.';
        } else if (keywords.includes('program') || keywords.includes('layanan')) {
            result = 'Program BWI: Edukasi, Sertifikasi, Digital Platform, Riset, Manajemen Aset, Konsultasi.';
        } else if (keywords.includes('kontak') || keywords.includes('hubungi')) {
            result = 'Kontak BWI: info@bwi.go.id | (021) 3929-2230 | bwi.go.id';
        } else {
            result = 'Informasi tidak ditemukan. Silakan kunjungi bwi.go.id untuk informasi lengkap.';
        }
        
        alert(`Hasil Pencarian:\n\n${result}\n\n🔍 Untuk informasi lebih lengkap, kunjungi bwi.go.id`);
    }
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Start time update
    updateTime();
    setInterval(updateTime, 60000);
    
    // Add hover effects to profile cards
    const profileCards = document.querySelectorAll('.profile-card');
    profileCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-overview-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add hover effects to link cards
    const linkCards = document.querySelectorAll('.link-card');
    linkCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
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
            }
        });
    });
    
    // Add animation to hero stats on scroll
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
    
    // Apply animation to hero stats
    document.querySelectorAll('.hero-stats .stat').forEach((stat, index) => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(30px)';
        stat.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(stat);
    });
    
    // Apply animation to profile cards
    document.querySelectorAll('.profile-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });
    
    // Apply animation to VM cards
    document.querySelectorAll('.vm-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });
    
    // Apply animation to service cards
    document.querySelectorAll('.service-overview-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Apply animation to link cards
    document.querySelectorAll('.link-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// KEYBOARD SHORTCUTS
document.addEventListener('keydown', function(e) {
    // Press 'O' to open official website
    if (e.key === 'o' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        visitOfficialWebsite();
    }
    
    // Press 'S' to search BWI info
    if (e.key === 's' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        searchBWIInfo();
    }
    
    // Press 'H' to show BWI history
    if (e.key === 'h' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        showBWIHistory();
    }
    
    // Press 'P' to show BWI programs
    if (e.key === 'p' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        showBWIPrograms();
    }
    
    // Press 'C' to show contact info
    if (e.key === 'c' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        contactBWI('general');
    }
    
    // Press 'W' to show wakaf potential calculator
    if (e.key === 'w' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        showWakafPotential();
    }
});

// EXPORT FUNCTIONS
window.tentangBWI = {
    visitOfficialWebsite,
    visitSatuWakaf,
    visitSIWAK,
    visitMarketplace,
    scrollToProfile,
    showBWIHistory,
    showBWIStructure,
    showBWIPrograms,
    showBWIStatistics,
    contactBWI,
    showWakafPotential,
    searchBWIInfo
};