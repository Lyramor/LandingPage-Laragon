// ==========================================
// TATA NASKAH PAGE JAVASCRIPT
// ==========================================

// TEMPLATE MANAGEMENT
function openTemplate(templateType) {
    const templates = {
        'aiw': {
            title: 'Template Akta Ikrar Wakaf (AIW)',
            description: 'Kumpulan template dan panduan untuk pembuatan Akta Ikrar Wakaf sesuai standar BWI',
            files: [
                'Template AIW Standar 2024.pdf',
                'Form Pengajuan AIW.docx',
                'Checklist Kelengkapan AIW.pdf',
                'Contoh AIW Tanah.pdf',
                'Panduan Pengisian AIW.pdf'
            ]
        },
        'nazhir': {
            title: 'Dokumen Nazhir Wakaf',
            description: 'Template surat, laporan, dan administrasi untuk nazhir wakaf tersertifikasi',
            files: [
                'Surat Permohonan Nazhir.docx',
                'Laporan Pengelolaan Bulanan.xlsx',
                'Laporan Keuangan Nazhir.xlsx',
                'Form Registrasi Nazhir.pdf',
                'Surat Pertanggungjawaban.docx',
                'Template Proposal Wakaf.docx'
            ]
        },
        'laporan': {
            title: 'Format Laporan Pengelolaan',
            description: 'Template laporan keuangan dan kegiatan pengelolaan wakaf yang standar',
            files: [
                'Laporan Keuangan Tahunan.xlsx',
                'Neraca Wakaf.xlsx',
                'Laporan Arus Kas.xlsx',
                'Budget Planning Wakaf.xlsx',
                'Laporan Kegiatan Nazhir.docx'
            ]
        },
        'sertifikat': {
            title: 'Sertifikat & Perizinan',
            description: 'Template sertifikat dan dokumen perizinan wakaf resmi',
            files: [
                'Template Sertifikat Nazhir.pdf',
                'Form Perizinan Wakaf.pdf',
                'Surat Kuasa Pengelolaan.docx',
                'Berita Acara Serah Terima.docx',
                'Sertifikat Wakaf Produktif.pdf'
            ]
        }
    };
    
    const template = templates[templateType];
    if (template) {
        alert(`${template.title}\n\n${template.description}\n\nDokumen Tersedia:\n• ${template.files.join('\n• ')}\n\nKlik "Download" pada masing-masing file\nSemua template dapat disesuaikan kebutuhan\nBantuan: (021) 3929-2230`);
    }
}

function downloadTemplate(templateId) {
    const templates = {
        'aiw-template-2024': {
            name: 'Template AIW Standar 2024',
            size: '2.3 MB',
            type: 'PDF'
        },
        'laporan-nazhir-2024': {
            name: 'Laporan Pengelolaan Nazhir',
            size: '890 KB',
            type: 'Excel'
        },
        'surat-kuasa-wakaf': {
            name: 'Surat Kuasa Pengelolaan Wakaf',
            size: '156 KB',
            type: 'Word'
        },
        'form-pendaftaran-nazhir': {
            name: 'Form Pendaftaran Nazhir',
            size: '1.2 MB',
            type: 'PDF'
        },
        'kontrak-pengelolaan-wakaf': {
            name: 'Kontrak Pengelolaan Wakaf Produktif',
            size: '445 KB',
            type: 'Word'
        }
    };
    
    const template = templates[templateId];
    if (template) {
        alert(`Download: ${template.name}\n\nJenis: ${template.type}\nUkuran: ${template.size}\n\nTemplate siap digunakan\nDapat disesuaikan kebutuhan\nSesuai standar BWI 2024\n\nLink download akan dikirim ke email\nSilakan login terlebih dahulu`);
    }
}

function previewTemplate(event, templateId) {
    event.stopPropagation();
    
    const previews = {
        'aiw-template-2024': 'Preview Template AIW:\n\nAKTA IKRAR WAKAF\n• Header BWI dan Logo\n• Data Wakif Lengkap\n• Objek Wakaf Detail\n• Data Nazhir\n• Saksi dan Tandatangan\n• Format Sesuai Standar 2024',
        'laporan-nazhir-2024': 'Preview Laporan Nazhir:\n\nLAPORAN PENGELOLAAN\n• Dashboard Summary\n• Laporan Keuangan\n• Kegiatan Bulanan\n• Progress Program\n• Grafik Visualisasi\n• Template Auto-Calculate',
        'surat-kuasa-wakaf': 'Preview Surat Kuasa:\n\nSURAT KUASA PENGELOLAAN\n• Kop Surat Resmi\n• Data Pemberi Kuasa\n• Data Penerima Kuasa\n• Ruang Lingkup Kuasa\n• Jangka Waktu\n• Tandatangan & Materai',
        'form-pendaftaran-nazhir': 'Preview Form Nazhir:\n\nFORMULIR PENDAFTARAN\n• Data Pribadi/Institusi\n• Pengalaman Nazhir\n• Kompetensi & Sertifikasi\n• Rencana Pengelolaan\n• Dokumen Persyaratan\n• Checklist Kelengkapan',
        'kontrak-pengelolaan-wakaf': 'Preview Kontrak:\n\nKONTRAK PENGELOLAAN\n• Para Pihak\n• Objek Wakaf\n• Hak dan Kewajiban\n• Jangka Waktu\n• Pembagian Hasil\n• Klausul Hukum'
    };
    
    alert(previews[templateId] || 'Preview tidak tersedia');
}

// CATEGORY MANAGEMENT
function showCategory(categoryType) {
    const categories = {
        'administrasi': {
            title: 'Dokumen Administrasi Umum',
            description: 'Kumpulan dokumen administratif untuk pengelolaan wakaf sehari-hari',
            documents: [
                'Surat Permohonan Wakaf',
                'Berita Acara Rapat',
                'Surat Keterangan Nazhir',
                'Form Aplikasi Online',
                'Surat Pengantar Resmi',
                'Template Undangan',
                'Formulir Registrasi',
                'Surat Pemberitahuan'
            ]
        },
        'hukum': {
            title: 'Dokumen Hukum Wakaf',
            description: 'Dokumen legal dan hukum yang diperlukan dalam administrasi wakaf',
            documents: [
                'Akta Ikrar Wakaf (AIW)',
                'Surat Kuasa Hukum',
                'Perjanjian Kerjasama',
                'Kontrak Pengelolaan Wakaf',
                'MOU dengan Pihak Ketiga',
                'Surat Pernyataan Hukum',
                'Akta Notaris',
                'Dokumen Legal Opinion'
            ]
        },
        'keuangan': {
            title: 'Dokumen Keuangan & Akuntansi',
            description: 'Template laporan keuangan dan sistem akuntansi wakaf',
            documents: [
                'Laporan Keuangan Bulanan',
                'Laporan Keuangan Tahunan',
                'Neraca Saldo Wakaf',
                'Laporan Arus Kas',
                'Budget Planning',
                'Audit Report Template',
                'Cash Flow Statement',
                'Financial Dashboard'
            ]
        },
        'sertifikasi': {
            title: 'Dokumen Sertifikasi & Pelatihan',
            description: 'Formulir dan dokumen untuk program sertifikasi nazhir BWI',
            documents: [
                'Formulir Pendaftaran Nazhir',
                'Sertifikat Kompetensi',
                'Evaluasi Pelatihan',
                'Portfolio Nazhir',
                'Surat Rekomendasi',
                'Kartu Tanda Nazhir',
                'Logbook Kegiatan',
                'Assessment Report'
            ]
        }
    };
    
    const category = categories[categoryType];
    if (category) {
        alert(`${category.title}\n\n${category.description}\n\nDokumen Tersedia:\n• ${category.documents.join('\n• ')}\n\nTotal: ${category.documents.length} dokumen\nSemua dapat diunduh gratis\nFormat: PDF, Word, Excel\nBantuan: dokumen@bwi.go.id`);
    }
}

function showAllTemplates() {
    alert('Semua Template Dokumen BWI:\n\nKATEGORI TERSEDIA:\n• Administrasi Umum (15 dokumen)\n• Hukum (10 dokumen)\n• Keuangan & Akuntansi (12 dokumen)\n• Sertifikasi & Pelatihan (8 dokumen)\n• Wakaf Produktif (6 dokumen)\n\nTotal: 50+ template dokumen\nGratis untuk nazhir terdaftar\nFormat: PDF, Word, Excel\nUpdate berkala sesuai regulasi\n\nAkses online 24/7\nSupport: dokumen@bwi.go.id');
}

// GUIDELINES MANAGEMENT
function openGuideline(guidelineType) {
    const guidelines = {
        'tata-cara-aiw': {
            title: 'Panduan Tata Cara Pembuatan AIW',
            content: 'TAHAPAN PEMBUATAN AIW:\n\n1️⃣ PERSIAPAN:\n• Verifikasi data wakif\n• Pastikan objek wakaf jelas\n• Siapkan dokumen pendukung\n\n2️⃣ PENGAJUAN:\n• Isi formulir di KUA\n• Lampirkan dokumen\n• Bayar biaya administrasi\n\n3️⃣ VERIFIKASI:\n• Pemeriksaan kelengkapan\n• Validasi data\n• Konfirmasi nazhir\n\n4️⃣ PENERBITAN:\n• Penandatanganan AIW\n• Pendaftaran ke BPN\n• Serah terima dokumen',
            pages: '24 halaman'
        },
        'standar-laporan': {
            title: 'Standar Pelaporan Nazhir',
            content: 'STANDAR PELAPORAN BWI:\n\n📋 LAPORAN WAJIB:\n• Laporan Bulanan (15 setiap bulan)\n• Laporan Tahunan (31 Januari)\n• Laporan Insidental (sesuai kebutuhan)\n\n📊 FORMAT STANDAR:\n• Header resmi BWI\n• Nomor dan tanggal\n• Isi laporan lengkap\n• Tanda tangan nazhir\n\n✅ KRITERIA PENILAIAN:\n• Kelengkapan data\n• Ketepatan waktu\n• Akurasi informasi\n• Transparansi keuangan',
            pages: '18 halaman'
        },
        'pedoman-dokumentasi': {
            title: 'Pedoman Dokumentasi Wakaf',
            content: 'SISTEM DOKUMENTASI WAKAF:\n\n📁 KLASIFIKASI DOKUMEN:\n• Dokumen Legal (AIW, Sertifikat)\n• Dokumen Administrasi\n• Laporan Keuangan\n• Foto dan Video\n\n💾 PENYIMPANAN:\n• Fisik: Filing cabinet\n• Digital: Cloud storage\n• Backup: Multiple lokasi\n• Keamanan: Password protect\n\n🔍 INDEXING SYSTEM:\n• Nomor urut\n• Tanggal\n• Kategori\n• Status dokumen',
            pages: '16 halaman'
        },
        'sop-administrasi': {
            title: 'SOP Administrasi Wakaf',
            content: 'STANDARD OPERATING PROCEDURE:\n\n📋 PROSEDUR UMUM:\n• Penerimaan dokumen\n• Verifikasi dan validasi\n• Proses pengajuan\n• Monitoring status\n• Penyelesaian\n\n⏱️ TIMELINE PROSES:\n• Pengajuan: 1 hari\n• Verifikasi: 3-5 hari\n• Approval: 2-3 hari\n• Penerbitan: 1-2 hari\n\n👥 STAKEHOLDER:\n• Wakif/Pemohon\n• Nazhir\n• BWI\n• KUA\n• BPN',
            pages: '32 halaman'
        }
    };
    
    const guideline = guidelines[guidelineType];
    if (guideline) {
        alert(`${guideline.title}\n\n${guideline.content}\n\nTotal: ${guideline.pages}\nDownload: Format PDF\nGratis untuk nazhir\nInfo: (021) 3929-2230`);
    }
}

// DIGITAL SERVICES
function openDigitalService(serviceType) {
    const services = {
        'document-generator': {
            title: 'Generator Dokumen Otomatis',
            description: 'Sistem pembuat dokumen wakaf otomatis dengan mengisi form online',
            features: [
                'Template AI-powered',
                'Auto-fill data',
                'Format standar BWI',
                'Export multiple format',
                'Validasi real-time',
                'Integrasi database'
            ]
        },
        'document-validator': {
            title: 'Validator Dokumen Digital',
            description: 'Sistem validasi otomatis untuk memeriksa kelengkapan dokumen wakaf',
            features: [
                'Check kelengkapan',
                'Validasi format',
                'Error detection',
                'Suggestion auto',
                'Compliance check',
                'Real-time feedback'
            ]
        },
        'digital-signature': {
            title: 'Tanda Tangan Digital BWI',
            description: 'Sistem tanda tangan elektronik resmi untuk dokumen wakaf',
            features: [
                'Legally binding',
                'Encrypted security',
                'Audit trail',
                'Multi-party signing',
                'Mobile compatible',
                'Blockchain verified'
            ]
        }
    };
    
    const service = services[serviceType];
    if (service) {
        alert(`${service.title}\n\n${service.description}\n\nFitur Utama:\n• ${service.features.join('\n• ')}\n\nStatus: Coming Soon!\nPlatform: Web & Mobile\nKeamanan: Enterprise level\nInfo: (021) 3929-2230 ext. 150`);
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

// DOCUMENT SEARCH
function searchDocuments() {
    const searchTerm = prompt('Cari dokumen atau template:');
    if (searchTerm) {
        const keywords = searchTerm.toLowerCase();
        let result = '';
        
        if (keywords.includes('aiw') || keywords.includes('akta')) {
            result = 'Template AIW tersedia dalam 5 format berbeda. Termasuk panduan lengkap pembuatan AIW sesuai standar BWI 2024.';
        } else if (keywords.includes('nazhir')) {
            result = 'Dokumen nazhir tersedia: Form pendaftaran, laporan pengelolaan, surat kuasa, dan portfolio. Total 12 template.';
        } else if (keywords.includes('laporan') || keywords.includes('keuangan')) {
            result = 'Template laporan keuangan: Bulanan, tahunan, neraca, arus kas, budget planning. Format Excel dan PDF.';
        } else if (keywords.includes('sertifikat')) {
            result = 'Dokumen sertifikasi: Form pendaftaran nazhir, template sertifikat, evaluasi pelatihan. Sesuai standar LSP BWI.';
        } else if (keywords.includes('kontrak') || keywords.includes('kuasa')) {
            result = 'Dokumen legal: Surat kuasa, kontrak pengelolaan, MOU, perjanjian kerjasama. Format Word dan PDF.';
        } else {
            result = 'Dokumen tidak ditemukan. Gunakan kata kunci: AIW, nazhir, laporan, sertifikat, atau kontrak.';
        }
        
        alert(`Hasil Pencarian Dokumen:\n\n${result}\n\n50+ template tersedia\nDownload gratis untuk nazhir\nBantuan: dokumen@bwi.go.id`);
    }
}

// DOCUMENT REQUEST
function requestDocument() {
    alert('Permintaan Dokumen Khusus:\n\nCARA PERMINTAAN:\n1. Kirim email ke dokumen@bwi.go.id\n2. Sebutkan jenis dokumen\n3. Tujuan penggunaan\n4. Data nazhir/institusi\n\nJENIS LAYANAN:\n• Kustomisasi template\n• Dokumen khusus daerah\n• Format non-standar\n• Konsultasi pembuatan\n\nRespon: 2-3 hari kerja\nBiaya: Gratis (nazhir terdaftar)\nHotline: (021) 3929-2230');
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Start time update
    updateTime();
    setInterval(updateTime, 60000);
    
    // Add hover effects to access cards
    const accessCards = document.querySelectorAll('.access-card');
    accessCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add hover effects to category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add hover effects to template items
    const templateItems = document.querySelectorAll('.template-item');
    templateItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add hover effects to guideline cards
    const guidelineCards = document.querySelectorAll('.guideline-card');
    guidelineCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Animate elements on scroll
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
    
    // Apply animation to cards
    document.querySelectorAll('.access-card, .category-card, .template-item, .guideline-card, .service-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// KEYBOARD SHORTCUTS
document.addEventListener('keydown', function(e) {
    // Press 'S' to search documents
    if (e.key === 's' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        searchDocuments();
    }
    
    // Press 'A' to show AIW templates
    if (e.key === 'a' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openTemplate('aiw');
    }
    
    // Press 'N' to show nazhir documents
    if (e.key === 'n' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openTemplate('nazhir');
    }
    
    // Press 'L' to show laporan templates
    if (e.key === 'l' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openTemplate('laporan');
    }
    
    // Press 'R' to request document
    if (e.key === 'r' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        requestDocument();
    }
});

// EXPORT FUNCTIONS
window.tataNaskah = {
    openTemplate,
    downloadTemplate,
    previewTemplate,
    showCategory,
    showAllTemplates,
    openGuideline,
    openDigitalService,
    searchDocuments,
    requestDocument
};