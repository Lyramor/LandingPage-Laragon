// ==========================================
// SERTIFIKASI PAGE JAVASCRIPT
// ==========================================

// CERTIFICATION NAVIGATION
function openCertificationService(url) {
    // Add loading animation
    const clickedButton = event.currentTarget;
    clickedButton.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        window.open(url, '_blank');
        clickedButton.style.transform = '';
    }, 150);
}

// LPP BWI FUNCTIONS
function showLPPInfo() {
    alert('Lembaga Pelatihan Profesi BWI:\n\nPelatihan Nazhir Wakaf\nSertifikasi Kompetensi\nKurikulum Terakreditasi\nInstruktur Berpengalaman\nEvaluasi Berkala\nSertifikat Resmi BWI\n\nDaftar pelatihan terbaru tersedia di portal resmi BWI!');
}

function showLPPPrograms() {
    alert('Program Pelatihan LPP BWI:\n\n1. Pelatihan Dasar Nazhir (40 jam)\n2. Manajemen Wakaf Produktif (60 jam)\n3. Akuntansi dan Keuangan Wakaf (50 jam)\n4. Hukum dan Regulasi Wakaf (30 jam)\n5. Pelatihan Refresh Nazhir (20 jam)\n6. Leadership untuk Nazhir (45 jam)\n\nSemua program tersertifikasi dan diakui secara nasional!');
}

// LSP BWI FUNCTIONS
function showLSPInfo() {
    alert('Lembaga Sertifikasi Profesi BWI:\n\nSertifikasi Nazhir Wakaf\nUji Kompetensi Profesi\nAsesmen Berkala\nSertifikasi Ulang\nMonitoring Kinerja\nAkreditasi BNSP\n\nSertifikasi resmi untuk profesi nazhir wakaf di Indonesia!');
}

function showLSPCertifications() {
    alert('Jenis Sertifikasi LSP BWI:\n\n🥉 Nazhir Tingkat Dasar\n- Sertifikat berlaku 3 tahun\n- Kompetensi dasar pengelolaan wakaf\n\n🥈 Nazhir Tingkat Menengah\n- Sertifikat berlaku 4 tahun\n- Kompetensi manajemen wakaf produktif\n\n🥇 Nazhir Tingkat Ahli\n- Sertifikat berlaku 5 tahun\n- Kompetensi strategis dan kepemimpinan\n\nSemua sertifikasi terakreditasi BNSP!');
}

// REGISTRATION FUNCTIONS
function startLPPRegistration() {
    const programs = [
        'Pilih program pelatihan yang diinginkan',
        'Lengkapi formulir pendaftaran online',
        'Upload dokumen persyaratan',
        'Lakukan pembayaran biaya pelatihan',
        'Konfirmasi jadwal dan tempat pelatihan',
        'Ikuti pelatihan sesuai jadwal',
        'Selesaikan evaluasi dan ujian',
        'Terima sertifikat pelatihan'
    ];
    
    alert('Proses Pendaftaran Pelatihan LPP BWI:\n\n' + programs.map((step, index) => `${index + 1}. ${step}`).join('\n') + '\n\nSilakan kunjungi portal resmi BWI untuk mendaftar!');
}

function startLSPRegistration() {
    const steps = [
        'Pastikan memenuhi persyaratan sertifikasi',
        'Daftar online di portal LSP BWI',
        'Upload portofolio dan dokumen',
        'Bayar biaya uji kompetensi',
        'Ikuti asesmen teori dan praktik',
        'Tunggu hasil evaluasi',
        'Terima sertifikat kompetensi'
    ];
    
    alert('Proses Sertifikasi LSP BWI:\n\n' + steps.map((step, index) => `${index + 1}. ${step}`).join('\n') + '\n\nPendaftaran dapat dilakukan sepanjang tahun!');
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

// PROGRAM TRACKING
function trackProgramClick(programName) {
    // Analytics tracking (can be integrated with Google Analytics, etc.)
    console.log(`Program clicked: ${programName}`);
    
    // You can add analytics code here
    // gtag('event', 'program_click', {
    //     'program_name': programName
    // });
}

// SEARCH FUNCTIONALITY
function searchPrograms() {
    const searchTerm = prompt('Cari program sertifikasi atau pelatihan:');
    if (searchTerm) {
        const programs = document.querySelectorAll('.program-card');
        let found = false;
        
        programs.forEach(program => {
            const title = program.querySelector('.program-title').textContent.toLowerCase();
            const description = program.querySelector('.program-description').textContent.toLowerCase();
            
            if (title.includes(searchTerm.toLowerCase()) || description.includes(searchTerm.toLowerCase())) {
                program.scrollIntoView({ behavior: 'smooth', block: 'center' });
                program.style.boxShadow = '0 0 20px rgba(5, 150, 105, 0.5)';
                setTimeout(() => {
                    program.style.boxShadow = '';
                }, 3000);
                found = true;
                return;
            }
        });
        
        if (!found) {
            alert('Program tidak ditemukan. Silakan coba kata kunci lain.');
        }
    }
}

// REQUIREMENTS CHECKER
function checkRequirements() {
    const requirements = {
        'Pelatihan Dasar': [
            'Minimal pendidikan SMA/sederajat',
            'Usia minimal 21 tahun',
            'Memiliki komitmen mengelola wakaf',
            'Fotokopi KTP dan ijazah'
        ],
        'Sertifikasi Nazhir': [
            'Sudah mengikuti pelatihan nazhir',
            'Pengalaman mengelola wakaf min. 1 tahun',
            'Rekomendasi dari lembaga/organisasi',
            'Portofolio pengelolaan wakaf'
        ]
    };
    
    const choice = prompt('Pilih jenis program:\n1. Pelatihan Dasar\n2. Sertifikasi Nazhir\n\nMasukkan nomor pilihan:');
    
    if (choice === '1') {
        alert('Persyaratan Pelatihan Dasar Nazhir:\n\n' + requirements['Pelatihan Dasar'].map((req, index) => `${index + 1}. ${req}`).join('\n'));
    } else if (choice === '2') {
        alert('Persyaratan Sertifikasi Nazhir:\n\n' + requirements['Sertifikasi Nazhir'].map((req, index) => `${index + 1}. ${req}`).join('\n'));
    } else {
        alert('Pilihan tidak valid. Silakan coba lagi.');
    }
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Start time update
    updateTime();
    setInterval(updateTime, 60000);
    
    // Add hover effects to organization cards
    const orgCards = document.querySelectorAll('.organization-card');
    orgCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add hover effects to program cards
    const programCards = document.querySelectorAll('.program-card');
    programCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
        
        card.addEventListener('click', function() {
            const programName = this.querySelector('.program-title').textContent;
            trackProgramClick(programName);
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
    
    // Apply animation to organization cards
    document.querySelectorAll('.organization-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });
    
    // Apply animation to program cards
    document.querySelectorAll('.program-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// KEYBOARD SHORTCUTS
document.addEventListener('keydown', function(e) {
    // Press 'S' to search programs
    if (e.key === 's' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        searchPrograms();
    }
    
    // Press 'R' to check requirements
    if (e.key === 'r' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        checkRequirements();
    }
    
    // Press '1' to register for LPP
    if (e.key === '1' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        startLPPRegistration();
    }
    
    // Press '2' to register for LSP
    if (e.key === '2' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        startLSPRegistration();
    }
});

// EXPORT FUNCTIONS
window.sertifikasi = {
    openCertificationService,
    showLPPInfo,
    showLPPPrograms,
    showLSPInfo,
    showLSPCertifications,
    startLPPRegistration,
    startLSPRegistration,
    searchPrograms,
    checkRequirements
};