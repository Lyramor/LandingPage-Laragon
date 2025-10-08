// ==========================================
// KONSULTASI PAGE JAVASCRIPT
// ==========================================

// WHATSAPP CONSULTATION
function openWhatsAppConsultation(type = 'general') {
    const consultationTypes = {
        general: {
            message: 'Halo BWI! Saya ingin berkonsultasi mengenai wakaf. Mohon bantuannya.',
            phone: '6281234567890' // Replace with actual BWI WhatsApp number
        },
        legal: {
            message: 'Halo BWI! Saya memerlukan konsultasi hukum wakaf. Bisakah dibantu?',
            phone: '6281234567890'
        },
        management: {
            message: 'Halo BWI! Saya ingin konsultasi mengenai manajemen dan pengelolaan wakaf.',
            phone: '6281234567890'
        },
        certification: {
            message: 'Halo BWI! Saya tertarik untuk berkonsultasi mengenai sertifikasi nazhir.',
            phone: '6281234567890'
        }
    };

    const consultation = consultationTypes[type];
    const encodedMessage = encodeURIComponent(consultation.message);
    const whatsappUrl = `https://wa.me/${consultation.phone}?text=${encodedMessage}`;
    
    // Add click animation
    const clickedButton = event.currentTarget;
    clickedButton.style.transform = 'scale(0.98)';
    
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        clickedButton.style.transform = '';
    }, 150);
}

// PHONE CONSULTATION
function openPhoneConsultation() {
    const phoneNumber = '02139292230'; // BWI phone number
    const message = `Menghubungi BWI di ${phoneNumber}\n\nJam operasional:\nSenin-Jumat: 08:00-17:00\nSabtu: 08:00-12:00`;
    
    if (confirm(message + '\n\nKlik OK untuk melanjutkan panggilan.')) {
        window.open(`tel:${phoneNumber}`, '_self');
    }
}

// FAQ FUNCTIONALITY
function toggleFAQ(faqItem) {
    const isActive = faqItem.classList.contains('active');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Toggle current item
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// CONSULTATION BOOKING
function bookConsultation() {
    const services = [
        'Konsultasi Umum Wakaf',
        'Konsultasi Hukum Wakaf',
        'Konsultasi Manajemen Wakaf',
        'Konsultasi Sertifikasi Nazhir',
        'Konsultasi Wakaf Produktif',
        'Konsultasi Wakaf Institusi'
    ];
    
    alert('Layanan Konsultasi BWI:\n\n' + services.join('\n') + '\n\nSilakan pilih metode konsultasi:\n• WhatsApp (24/7)\n• Telepon (Jam Kerja)\n• Email (1x24 jam)');
}

// EMAIL CONSULTATION
function openEmailConsultation() {
    const emailSubject = encodeURIComponent('Konsultasi Wakaf - BWI');
    const emailBody = encodeURIComponent(`Yth. Tim Konsultasi BWI,

Saya ingin berkonsultasi mengenai:
[ ] Hukum Wakaf
[ ] Manajemen Wakaf
[ ] Sertifikasi Nazhir
[ ] Wakaf Produktif
[ ] Lainnya: ___________

Detail pertanyaan:


Nama: 
Instansi/Organisasi:
Nomor Telepon:

Terima kasih.`);
    
    const emailUrl = `mailto:konsultasi@bwi.go.id?subject=${emailSubject}&body=${emailBody}`;
    window.open(emailUrl, '_blank');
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

// CONSULTATION TRACKING
function trackConsultationClick(type) {
    // Analytics tracking (can be integrated with Google Analytics, etc.)
    console.log(`Consultation clicked: ${type}`);
    
    // You can add analytics code here
    // gtag('event', 'consultation_click', {
    //     'consultation_type': type
    // });
}

// CONSULTATION HOURS CHECK
function checkConsultationHours() {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const hour = now.getHours();
    
    let isOpen = false;
    let message = '';
    
    if (day >= 1 && day <= 5) { // Monday to Friday
        if (hour >= 8 && hour < 17) {
            isOpen = true;
            message = 'Tim konsultasi sedang online! Silakan hubungi kami.';
        } else {
            message = 'Tim konsultasi offline. Jam kerja: 08:00-17:00 (Senin-Jumat)\n\nAnda tetap bisa mengirim pesan WhatsApp.';
        }
    } else if (day === 6) { // Saturday
        if (hour >= 8 && hour < 12) {
            isOpen = true;
            message = 'Tim konsultasi sedang online! Silakan hubungi kami.';
        } else {
            message = 'Tim konsultasi offline. Jam kerja: 08:00-12:00 (Sabtu)\n\nAnda tetap bisa mengirim pesan WhatsApp.';
        }
    } else { // Sunday
        message = 'Tim konsultasi libur hari ini.\n\nAnda tetap bisa mengirim pesan WhatsApp.';
    }
    
    alert(message);
    return isOpen;
}

// FAQ SEARCH
function searchFAQ() {
    const searchTerm = prompt('Cari pertanyaan dalam FAQ:');
    if (searchTerm) {
        const faqItems = document.querySelectorAll('.faq-item');
        let found = false;
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer-content').textContent.toLowerCase();
            
            if (question.includes(searchTerm.toLowerCase()) || answer.includes(searchTerm.toLowerCase())) {
                item.scrollIntoView({ behavior: 'smooth', block: 'center' });
                item.classList.add('active');
                item.style.boxShadow = '0 0 20px rgba(124, 58, 237, 0.5)';
                setTimeout(() => {
                    item.style.boxShadow = '';
                }, 3000);
                found = true;
                return;
            }
        });
        
        if (!found) {
            alert('Pertanyaan tidak ditemukan dalam FAQ. Silakan hubungi kami untuk konsultasi langsung.');
        }
    }
}

// CONSULTATION SCHEDULER
function scheduleConsultation() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const availableSlots = [
        '09:00 - 10:00',
        '10:00 - 11:00', 
        '11:00 - 12:00',
        '13:00 - 14:00',
        '14:00 - 15:00',
        '15:00 - 16:00'
    ];
    
    alert(`Jadwal Konsultasi Tersedia:\n\n${tomorrow.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\n\nJam Tersedia:\n${availableSlots.map((slot, index) => `${index + 1}. ${slot}`).join('\n')}\n\nUntuk membuat janji konsultasi, silakan hubungi WhatsApp kami dengan menyebutkan tanggal dan jam yang diinginkan.`);
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Start time update
    updateTime();
    setInterval(updateTime, 60000);
    
    // Add FAQ click handlers
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            toggleFAQ(faqItem);
        });
    });
    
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
    
    // Add hover effects to contact cards
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(card => {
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
    
    // Apply animation to service cards
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });
    
    // Apply animation to FAQ items
    document.querySelectorAll('.faq-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(item);
    });
});

// KEYBOARD SHORTCUTS
document.addEventListener('keydown', function(e) {
    // Press 'W' to open WhatsApp
    if (e.key === 'w' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openWhatsAppConsultation('general');
    }
    
    // Press 'P' to open phone consultation
    if (e.key === 'p' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openPhoneConsultation();
    }
    
    // Press 'S' to search FAQ
    if (e.key === 's' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        searchFAQ();
    }
    
    // Press 'H' to check consultation hours
    if (e.key === 'h' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        checkConsultationHours();
    }
    
    // Press 'E' to open email consultation
    if (e.key === 'e' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        openEmailConsultation();
    }
});

// EXPORT FUNCTIONS
window.konsultasi = {
    openWhatsAppConsultation,
    openPhoneConsultation,
    openEmailConsultation,
    toggleFAQ,
    bookConsultation,
    checkConsultationHours,
    scheduleConsultation,
    searchFAQ
};