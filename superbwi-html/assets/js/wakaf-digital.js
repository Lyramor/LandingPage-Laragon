// ==========================================
// WAKAF DIGITAL PAGE JAVASCRIPT
// ==========================================

// PLATFORM NAVIGATION
function openPlatform(url) {
    // Add loading animation
    const clickedCard = event.currentTarget;
    clickedCard.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        window.open(url, '_blank');
        clickedCard.style.transform = '';
    }, 150);
}

// QUICK ACCESS FUNCTIONS
function showWakafGuide() {
    alert('Panduan Wakaf Digital:\n\nCara Berwakaf Online\nKeamanan Transaksi\nJenis-jenis Wakaf\nTips Memilih Platform\nBantuan Customer Service\n\nPanduan lengkap akan segera tersedia!');
}

function showWakafCalculator() {
    const amount = prompt('Masukkan jumlah yang ingin diwakafkan (Rp):');
    if (amount && !isNaN(amount)) {
        const numAmount = parseInt(amount);
        const suggestions = calculateWakafSuggestions(numAmount);
        alert(`Kalkulator Wakaf:\n\nJumlah: Rp ${numAmount.toLocaleString('id-ID')}\n\nSaran Distribusi:\n${suggestions}`);
    }
}

function calculateWakafSuggestions(amount) {
    const suggestions = [];
    
    if (amount >= 10000000) { // 10 juta+
        suggestions.push('40% Wakaf Produktif (Bisnis/Properti)');
        suggestions.push('30% Wakaf Pendidikan');
        suggestions.push('20% Wakaf Kesehatan');
        suggestions.push('10% Wakaf Sosial');
    } else if (amount >= 1000000) { // 1 juta+
        suggestions.push('50% Wakaf Pendidikan');
        suggestions.push('30% Wakaf Kesehatan');
        suggestions.push('20% Wakaf Sosial');
    } else if (amount >= 100000) { // 100rb+
        suggestions.push('60% Wakaf Pendidikan');
        suggestions.push('40% Wakaf Sosial');
    } else {
        suggestions.push('100% Wakaf Sosial');
    }
    
    return suggestions.join('\n');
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

// PLATFORM TRACKING
function trackPlatformClick(platformName) {
    // Analytics tracking (can be integrated with Google Analytics, etc.)
    console.log(`Platform clicked: ${platformName}`);
    
    // You can add analytics code here
    // gtag('event', 'platform_click', {
    //     'platform_name': platformName
    // });
}

// SEARCH FUNCTIONALITY
function searchPlatforms() {
    const searchTerm = prompt('Cari platform wakaf:');
    if (searchTerm) {
        const platforms = document.querySelectorAll('.platform-card');
        let found = false;
        
        platforms.forEach(platform => {
            const name = platform.querySelector('.platform-name').textContent.toLowerCase();
            const description = platform.querySelector('.platform-description').textContent.toLowerCase();
            
            if (name.includes(searchTerm.toLowerCase()) || description.includes(searchTerm.toLowerCase())) {
                platform.scrollIntoView({ behavior: 'smooth', block: 'center' });
                platform.style.boxShadow = '0 0 20px rgba(0, 118, 82, 0.5)';
                setTimeout(() => {
                    platform.style.boxShadow = '';
                }, 3000);
                found = true;
                return;
            }
        });
        
        if (!found) {
            alert('Platform tidak ditemukan. Silakan coba kata kunci lain.');
        }
    }
}

// PLATFORM COMPARISON
function comparePlatforms() {
    alert('Perbandingan Platform Wakaf:\n\nSatuWakaf.id\n✅ Fitur terlengkap\n✅ Marketplace terintegrasi\n✅ Mobile app tersedia\n\nWakaf BWI\n✅ Platform resmi pemerintah\n✅ Sertifikasi nazhir\n✅ Data wakaf nasional\n\nBerkahWakaf.id\n✅ Fokus wakaf sosial\n✅ Program bantuan\n✅ Interface user-friendly\n\nFitur perbandingan detail akan segera tersedia!');
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Start time update
    updateTime();
    setInterval(updateTime, 60000);
    
    // Add hover effects to platform cards
    const platformCards = document.querySelectorAll('.platform-card');
    platformCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add click tracking to platform cards
    platformCards.forEach(card => {
        card.addEventListener('click', function() {
            const platformName = this.querySelector('.platform-name').textContent;
            trackPlatformClick(platformName);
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
});

// KEYBOARD SHORTCUTS
document.addEventListener('keydown', function(e) {
    // Press 'S' to search platforms
    if (e.key === 's' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        searchPlatforms();
    }
    
    // Press 'C' to compare platforms
    if (e.key === 'c' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        comparePlatforms();
    }
    
    // Press '1' to open SatuWakaf
    if (e.key === '1' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openPlatform('https://apps.satuwakaf.id');
    }
});