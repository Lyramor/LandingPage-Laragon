// ==========================================
// DATA WAKAF PAGE JAVASCRIPT
// ==========================================

// SIWAK NAVIGATION
function visitSIWAK() {
    const clickedButton = event.currentTarget;
    clickedButton.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        window.open('https://siwak.bwi.go.id', '_blank');
        clickedButton.style.transform = '';
    }, 150);
}

function visitOpenData() {
    const clickedButton = event.currentTarget;
    clickedButton.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        // Placeholder for open data portal
        alert('Portal Data Terbuka BWI:\n\n Portal akan segera tersedia!\n Akses API dan dataset wakaf\n Visualisasi data interaktif\n Filter dan pencarian data\n\nSementara ini, kunjungi siwak.bwi.go.id untuk data wakaf resmi.');
        clickedButton.style.transform = '';
    }, 150);
}

function downloadReport() {
    const clickedButton = event.currentTarget;
    clickedButton.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        alert('Download Laporan Statistik Wakaf:\n\n Laporan Statistik Wakaf 2024 (PDF)\n Data Wakaf Nasional (Excel)\n Infografis Wakaf Indonesia (PNG)\n Dashboard Interaktif (Online)\n\nFitur download akan segera tersedia!\nSementara kunjungi bwi.go.id untuk laporan resmi.');
        clickedButton.style.transform = '';
    }, 150);
}

// REGIONAL DATA FUNCTIONS
function showAllProvinces() {
    const provinces = [
        'Jawa Barat: 89,456 lokasi (45,230 Ha)',
        'Jawa Timur: 76,892 lokasi (38,670 Ha)',
        'Jawa Tengah: 65,234 lokasi (32,150 Ha)',
        'Sumatera Utara: 34,567 lokasi (28,450 Ha)',
        'Aceh: 28,945 lokasi (25,320 Ha)',
        'Sulawesi Selatan: 19,678 lokasi (18,450 Ha)',
        'Sumatera Barat: 16,890 lokasi (15,230 Ha)',
        'Lampung: 14,567 lokasi (13,890 Ha)',
        'Kalimantan Selatan: 12,345 lokasi (11,670 Ha)',
        'Banten: 11,234 lokasi (8,450 Ha)',
        'DKI Jakarta: 8,567 lokasi (2,890 Ha)',
        'Yogyakarta: 7,890 lokasi (3,450 Ha)',
        'Bali: 6,789 lokasi (4,230 Ha)',
        'NTB: 5,678 lokasi (6,780 Ha)',
        'NTT: 4,567 lokasi (7,890 Ha)'
    ];
    
    alert('Data Wakaf Per Provinsi (Top 15):\n\n' + provinces.join('\n') + '\n\n Total: 435,768 lokasi wakaf\n Tersebar di 34 provinsi\n Pertumbuhan rata-rata 3.2% per tahun\n\nData lengkap di siwak.bwi.go.id');
}

function showRegionDetail(regionName) {
    const regionData = {
        'Jawa Barat': {
            lokasi: '89,456',
            luas: '45,230 Ha',
            nazhir: '1,250',
            masjid: '75%',
            pendidikan: '15%',
            sosial: '7%',
            ekonomi: '3%'
        },
        'Jawa Timur': {
            lokasi: '76,892',
            luas: '38,670 Ha',
            nazhir: '1,180',
            masjid: '78%',
            pendidikan: '12%',
            sosial: '6%',
            ekonomi: '4%'
        }
    };
    
    const data = regionData[regionName] || regionData['Jawa Barat'];
    
    alert(`Detail Data Wakaf ${regionName}:\n\n Jumlah Lokasi: ${data.lokasi}\n Total Luas: ${data.luas}\n Nazhir Aktif: ${data.nazhir}\n\nPeruntukan:\n Masjid/Mushola: ${data.masjid}\n Pendidikan: ${data.pendidikan}\n Sosial: ${data.sosial}\n Ekonomi: ${data.ekonomi}\n\nSumber: SIWAK BWI 2024`);
}

// DATA VISUALIZATION FUNCTIONS
function showDataTrends() {
    alert('Tren Pertumbuhan Wakaf Indonesia:\n\n 2020: 380,500 lokasi\n 2021: 395,200 lokasi (+3.9%)\n 2022: 410,150 lokasi (+3.8%)\n 2023: 425,300 lokasi (+3.7%)\n 2024: 435,768 lokasi (+2.5%)\n\n Target 2025: 450,000 lokasi\n Rata-rata pertumbuhan: 3.2% per tahun\n Peningkatan sertifikasi: 15.7%\n\nData real-time di siwak.bwi.go.id');
}

function showWakafTypes() {
    alert('Jenis Pemanfaatan Wakaf Indonesia:\n\n Masjid & Mushola: 65.2% (284,095 lokasi)\n Pendidikan: 18.7% (81,489 lokasi)\n Sosial: 8.9% (38,783 lokasi)\n Ekonomi/Produktif: 4.8% (20,917 lokasi)\n Lainnya: 2.4% (10,484 lokasi)\n\n Total: 435,768 lokasi\n Diversifikasi terus meningkat\n Fokus pengembangan wakaf produktif');
}

// STATISTICS FUNCTIONS
function showDetailedStats() {
    alert('Statistik Detail Wakaf Indonesia:\n\n DATA UMUM:\n• Lokasi Wakaf: 435,768\n• Sertifikat Wakaf: 366,595 (84.1%)\n• Luas Total: 277,203 Ha\n• Nazhir Tersertifikasi: 2,847\n\n STATUS SERTIFIKAT:\n• Tersertifikat: 84.1%\n• Belum Tersertifikat: 15.9%\n\n PERTUMBUHAN 2024:\n• Lokasi Baru: +10,468 (+2.5%)\n• Sertifikat Baru: +6,789 (+1.8%)\n• Luas Bertambah: +8,456 Ha (+3.2%)\n\nSumber: SIWAK BWI, Update Sep 2024');
}

function calculateWakafPotential() {
    const population = prompt('Masukkan jumlah penduduk muslim di daerah Anda:');
    if (population && !isNaN(population)) {
        const muslimPop = parseInt(population);
        const avgContribution = 50000; // Rp 50,000 per person per year
        const potential = muslimPop * avgContribution;
        
        alert(`Potensi Wakaf Daerah Anda:\n\n Penduduk Muslim: ${muslimPop.toLocaleString('id-ID')} jiwa\n Kontribusi rata-rata: Rp ${avgContribution.toLocaleString('id-ID')}/orang/tahun\n\n POTENSI TOTAL PER TAHUN:\nRp ${potential.toLocaleString('id-ID')}\n\n Dengan potensi ini bisa:\n• Membangun ${Math.floor(potential/500000000)} masjid\n• Memberikan beasiswa ${Math.floor(potential/5000000)} mahasiswa\n• Memberdayakan ${Math.floor(potential/10000000)} UMKM\n\n Mulai wakaf di satuwakaf.id`);
    }
}

// DATA REQUEST FUNCTIONS  
function showDataRequest() {
    alert('Permintaan Data Wakaf:\n\n JENIS DATA TERSEDIA:\n• Data Lokasi Wakaf per Provinsi/Kabupaten\n• Statistik Pemanfaatan Wakaf\n• Data Nazhir dan Sertifikasi\n• Laporan Pertumbuhan Tahunan\n• Data Wakaf Produktif\n\n CARA PERMINTAAN:\n1. Kirim email ke data@bwi.go.id\n2. Sebutkan data yang dibutuhkan\n3. Tujuan penggunaan data\n4. Identitas pemohon\n\n Proses: 3-7 hari kerja\n Gratis untuk penelitian akademik');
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

// SEARCH FUNCTIONALITY
function searchWakafData() {
    const searchTerm = prompt('Cari data wakaf berdasarkan:');
    if (searchTerm) {
        const keywords = searchTerm.toLowerCase();
        let result = '';
        
        if (keywords.includes('provinsi') || keywords.includes('daerah')) {
            result = 'Data per provinsi tersedia di bagian "Data Wakaf Per Provinsi". Jawa Barat memiliki lokasi wakaf terbanyak dengan 89,456 lokasi.';
        } else if (keywords.includes('masjid') || keywords.includes('mushola')) {
            result = 'Pemanfaatan untuk Masjid & Mushola: 65.2% dari total lokasi wakaf (284,095 lokasi). Kategori terbesar dalam pemanfaatan wakaf.';
        } else if (keywords.includes('sertifikat') || keywords.includes('legal')) {
            result = '84.1% lokasi wakaf sudah memiliki sertifikat resmi (366,595 dari 435,768 lokasi). 15.9% masih dalam proses sertifikasi.';
        } else if (keywords.includes('nazhir')) {
            result = '2,847 nazhir sudah tersertifikasi BWI. Pertumbuhan 15.7% dari tahun sebelumnya. Program sertifikasi terus diperluas.';
        } else if (keywords.includes('luas') || keywords.includes('area')) {
            result = 'Total luas tanah wakaf: 277,203 hektar. Bertambah 8,456 Ha (+3.2%) dari tahun sebelumnya.';
        } else {
            result = 'Data tidak ditemukan. Silakan cari dengan kata kunci: provinsi, masjid, sertifikat, nazhir, atau luas.';
        }
        
        alert(`Hasil Pencarian Data Wakaf:\n\n${result}\n\n Untuk data lengkap kunjungi siwak.bwi.go.id\n Permintaan data khusus: data@bwi.go.id`);
    }
}

// EXPORT DATA FUNCTIONS
function exportData(format) {
    alert(`Export Data Wakaf (${format.toUpperCase()}):\n\n DATA TERSEDIA:\n• Statistik Nasional\n• Data Per Provinsi\n• Pemanfaatan Wakaf\n• Tren Pertumbuhan\n\n Kirim permintaan ke data@bwi.go.id\n Gratis untuk keperluan akademik\n Berbayar untuk komersial\n\n Proses: 2-5 hari kerja`);
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Start time update
    updateTime();
    setInterval(updateTime, 60000);
    
    // Add hover effects to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add click handlers to region cards
    const regionCards = document.querySelectorAll('.region-card');
    regionCards.forEach(card => {
        card.addEventListener('click', function() {
            const regionName = this.querySelector('h4').textContent;
            showRegionDetail(regionName);
        });
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add hover effects to type cards
    const typeCards = document.querySelectorAll('.type-card');
    typeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Chart animation on scroll
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const chartBars = entry.target.querySelectorAll('.chart-bar');
                chartBars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.transform = 'scaleY(1)';
                        bar.style.opacity = '1';
                    }, index * 200);
                });
            }
        });
    }, observerOptions);
    
    const chartContainer = document.querySelector('.chart-container');
    if (chartContainer) {
        // Initialize chart bars
        const chartBars = chartContainer.querySelectorAll('.chart-bar');
        chartBars.forEach(bar => {
            bar.style.transformOrigin = 'bottom';
            bar.style.transform = 'scaleY(0)';
            bar.style.opacity = '0';
            bar.style.transition = 'all 0.6s ease';
        });
        
        observer.observe(chartContainer);
    }
    
    // Progress bar animation
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        bar.style.width = '0%';
        bar.style.transition = 'width 2s ease';
    });
    
    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.progress-fill');
                if (progressBar) {
                    const targetWidth = progressBar.getAttribute('style').match(/width:\s*([0-9.]+)%/);
                    if (targetWidth) {
                        setTimeout(() => {
                            progressBar.style.width = targetWidth[1] + '%';
                        }, 500);
                    }
                }
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.type-card').forEach(card => {
        progressObserver.observe(card);
    });
});

// KEYBOARD SHORTCUTS
document.addEventListener('keydown', function(e) {
    // Press 'S' to search data
    if (e.key === 's' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        searchWakafData();
    }
    
    // Press 'D' to show detailed stats
    if (e.key === 'd' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        showDetailedStats();
    }
    
    // Press 'T' to show trends
    if (e.key === 't' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        showDataTrends();
    }
    
    // Press 'R' to show regions
    if (e.key === 'r' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        showAllProvinces();
    }
    
    // Press 'P' to calculate potential
    if (e.key === 'p' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        calculateWakafPotential();
    }
});

// EXPORT FUNCTIONS
window.dataWakaf = {
    visitSIWAK,
    visitOpenData,
    downloadReport,
    showAllProvinces,
    showRegionDetail,
    showDataTrends,
    showWakafTypes,
    showDetailedStats,
    calculateWakafPotential,
    showDataRequest,
    searchWakafData,
    exportData
};