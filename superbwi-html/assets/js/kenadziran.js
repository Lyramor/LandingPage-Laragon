// ==========================================
// KENADZIRAN PAGE JAVASCRIPT
// ==========================================

// SERVICE NAVIGATION
function openService(url) {
    // Add loading animation
    const clickedCard = event.currentTarget;
    clickedCard.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        window.open(url, '_blank');
        clickedCard.style.transform = '';
    }, 150);
}

// NAZHIR GUIDE FUNCTION
function showNazhirGuide() {
    alert('Panduan Nazhir:\n\nSyarat dan Ketentuan Nazhir\nProses Pendaftaran\nKewajiban Pelaporan\nProgram Pelatihan\nKontak Bantuan\n\nPanduan lengkap akan segera tersedia!');
}

// NAZHIR TRAINING FUNCTION
function showNazhirTraining() {
    alert('Program Pelatihan Nazhir:\n\nPelatihan Dasar Nazhir\nManajemen Wakaf Produktif\nPengelolaan Keuangan Wakaf\nPelaporan dan Akuntabilitas\nAudit dan Evaluasi\n\nJadwal pelatihan terbaru akan segera diumumkan!');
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

// SERVICE TRACKING
function trackServiceClick(serviceName) {
    // Analytics tracking (can be integrated with Google Analytics, etc.)
    console.log(`Service clicked: ${serviceName}`);
    
    // You can add analytics code here
    // gtag('event', 'service_click', {
    //     'service_name': serviceName
    // });
}

// SEARCH FUNCTIONALITY
function searchServices() {
    const searchTerm = prompt('Cari layanan kenadziran:');
    if (searchTerm) {
        const services = document.querySelectorAll('.service-card');
        let found = false;
        
        services.forEach(service => {
            const name = service.querySelector('.service-name').textContent.toLowerCase();
            const description = service.querySelector('.service-description').textContent.toLowerCase();
            
            if (name.includes(searchTerm.toLowerCase()) || description.includes(searchTerm.toLowerCase())) {
                service.scrollIntoView({ behavior: 'smooth', block: 'center' });
                service.style.boxShadow = '0 0 20px rgba(30, 64, 175, 0.5)';
                setTimeout(() => {
                    service.style.boxShadow = '';
                }, 3000);
                found = true;
                return;
            }
        });
        
        if (!found) {
            alert('Layanan tidak ditemukan. Silakan coba kata kunci lain.');
        }
    }
}

// SERVICE COMPARISON
function compareServices() {
    alert('Perbandingan Layanan Kenadziran:\n\nE-Service BWI\n✅ Platform resmi pemerintah\n✅ Pendaftaran dan pelaporan nazhir\n✅ Verifikasi digital\n\nCatat Wakaf\n✅ Manajemen aset wakaf\n✅ Pencatatan komprehensif\n✅ Monitoring real-time\n\nSamawi\n✅ Pengelolaan keuangan wakaf\n✅ Akuntansi profesional\n✅ Laporan keuangan detail\n\nFitur perbandingan detail akan segera tersedia!');
}

// NAZHIR REGISTRATION WIZARD
function startNazhirRegistration() {
    const steps = [
        'Pilih jenis nazhir (Perorangan/Organisasi)',
        'Lengkapi data diri dan kontak',
        'Upload dokumen persyaratan',
        'Verifikasi data dan submit',
        'Tunggu proses review BWI'
    ];
    
    alert('Proses Pendaftaran Nazhir:\n\n' + steps.map((step, index) => `${index + 1}. ${step}`).join('\n') + '\n\nSilakan akses E-Service BWI untuk memulai pendaftaran.');
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Start time update
    updateTime();
    setInterval(updateTime, 60000);
    
    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add click tracking to service cards
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceName = this.querySelector('.service-name').textContent;
            trackServiceClick(serviceName);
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
    
    // Add animation to stats on scroll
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
    
    // Apply animation to quick buttons
    document.querySelectorAll('.quick-btn').forEach((btn, index) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
        btn.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(btn);
    });
    
    // Apply animation to info items
    document.querySelectorAll('.info-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(item);
    });
});

// KEYBOARD SHORTCUTS
document.addEventListener('keydown', function(e) {
    // Press 'S' to search services
    if (e.key === 's' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        searchServices();
    }
    
    // Press 'C' to compare services
    if (e.key === 'c' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        compareServices();
    }
    
    // Press 'R' to start registration
    if (e.key === 'r' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        startNazhirRegistration();
    }
    
    // Press '1' to open E-Service BWI
    if (e.key === '1' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openService('https://eservice.bwi.go.id');
    }
    
    // Press '2' to open Catat Wakaf
    if (e.key === '2' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openService('https://catatwakaf.bwi.go.id');
    }
    
    // Press '3' to open Samawi
    if (e.key === '3' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openService('https://samawi.bwi.go.id');
    }
});

// EXPORT FUNCTIONS
window.kenadziran = {
    openService,
    showNazhirGuide,
    showNazhirTraining,
    searchServices,
    compareServices,
    startNazhirRegistration
};