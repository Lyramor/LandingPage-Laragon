/**
 * BWI SuperApps JavaScript Framework
 * Mobile-First Web Application
 */

class BWIApp {
    constructor() {
        this.init();
        this.bindEvents();
        this.loadMockData();
    }

    init() {
        // Initialize app
        this.isLoading = false;
        this.currentPage = this.getCurrentPage();
        this.initializeComponents();
        this.setupServiceWorker();
    }

    getCurrentPage() {
        const path = window.location.pathname;
        const page = path.split('/').pop().replace('.html', '') || 'index';
        return page;
    }

    bindEvents() {
        // Navigation events
        document.addEventListener('click', this.handleNavigation.bind(this));
        
        // Window events
        window.addEventListener('scroll', this.handleScroll.bind(this));
        window.addEventListener('resize', this.handleResize.bind(this));
        
        // Touch events for mobile
        document.addEventListener('touchstart', this.handleTouchStart.bind(this));
        
        // Form events
        document.addEventListener('submit', this.handleFormSubmit.bind(this));
    }

    initializeComponents() {
        // Initialize counters
        this.initializeCounters();
        
        // Initialize charts
        this.initializeCharts();
        
        // Initialize modals
        this.initializeModals();
        
        // Initialize tooltips
        this.initializeTooltips();
        
        // Initialize lazy loading
        this.initializeLazyLoading();
    }

    // Navigation Handler
    handleNavigation(event) {
        const target = event.target.closest('[data-navigate]');
        if (!target) return;

        event.preventDefault();
        const url = target.dataset.navigate;
        const external = target.dataset.external === 'true';

        if (external) {
            window.open(url, '_blank', 'noopener,noreferrer');
        } else {
            this.navigateTo(url);
        }
    }

    navigateTo(url) {
        if (this.isLoading) return;

        this.showLoadingState();
        
        // Add page transition effect
        document.body.classList.add('page-transitioning');
        
        setTimeout(() => {
            window.location.href = url;
        }, 300);
    }

    // External Link Handlers
    redirectToSatuWakaf() {
        window.open('https://satuwakaf.id', '_blank');
    }

    redirectToWakafBWI() {
        window.open('https://wakaf.bwi.go.id', '_blank');
    }

    redirectToEService() {
        window.open('https://eservice.bwi.go.id', '_blank');
    }

    redirectToCatatWakaf() {
        window.open('https://catatywakaf.bwi.go.id', '_blank');
    }

    // Counter Animation
    initializeCounters() {
        const counters = document.querySelectorAll('[data-counter]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });

        counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseInt(element.dataset.counter);
        const duration = parseInt(element.dataset.duration) || 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = this.formatNumber(Math.floor(current));
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = this.formatNumber(target);
            }
        };

        updateCounter();
    }

    formatNumber(num) {
        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(1) + ' Triliun';
        } else if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + ' Juta';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + ' Ribu';
        }
        return num.toString();
    }

    // Charts and Data Visualization
    initializeCharts() {
        // Initialize wakaf statistics chart
        this.initWakafChart();
        
        // Initialize regional distribution chart
        this.initRegionalChart();
        
        // Initialize nazhir rankings
        this.initNazhirRankings();
    }

    initWakafChart() {
        const chartElement = document.getElementById('wakafChart');
        if (!chartElement) return;

        // Simple chart implementation using CSS animations
        const data = this.getMockWakafData();
        this.renderSimpleChart(chartElement, data);
    }

    initRegionalChart() {
        const chartElement = document.getElementById('regionalChart');
        if (!chartElement) return;

        const data = this.getMockRegionalData();
        this.renderRegionalChart(chartElement, data);
    }

    renderSimpleChart(element, data) {
        element.innerHTML = '';
        
        data.forEach((item, index) => {
            const bar = document.createElement('div');
            bar.className = 'chart-bar';
            bar.style.height = `${(item.value / Math.max(...data.map(d => d.value))) * 100}%`;
            bar.style.backgroundColor = `hsl(${140 + index * 20}, 70%, 50%)`;
            bar.innerHTML = `
                <div class="chart-bar-label">${item.label}</div>
                <div class="chart-bar-value">${this.formatNumber(item.value)}</div>
            `;
            element.appendChild(bar);
        });
    }

    initNazhirRankings() {
        const rankingsElement = document.getElementById('nazhirRankings');
        if (!rankingsElement) return;

        const rankings = this.getMockNazhirData();
        this.renderNazhirRankings(rankingsElement, rankings);
    }

    renderNazhirRankings(element, rankings) {
        element.innerHTML = '';
        
        rankings.forEach((nazhir, index) => {
            const item = document.createElement('div');
            item.className = 'nazhir-ranking-item';
            item.innerHTML = `
                <div class="ranking-position">#${index + 1}</div>
                <div class="ranking-info">
                    <div class="ranking-logo">
                        <img src="${nazhir.logo}" alt="${nazhir.name}" onerror="this.style.display='none'">
                        <div class="logo-fallback">${nazhir.name.substring(0, 2)}</div>
                    </div>
                    <div class="ranking-details">
                        <h4>${nazhir.name}</h4>
                        <p>Aset Wakaf: ${this.formatNumber(nazhir.assets)}</p>
                        <div class="ranking-stats">
                            <span>${nazhir.programs} Program</span>
                            <span>★ ${nazhir.rating}</span>
                        </div>
                    </div>
                </div>
                <div class="ranking-type ${nazhir.type}">${nazhir.type}</div>
            `;
            element.appendChild(item);
        });
    }

    // Modal System
    initializeModals() {
        const modalTriggers = document.querySelectorAll('[data-modal]');
        modalTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const modalId = trigger.dataset.modal;
                this.showModal(modalId);
            });
        });

        // Close modal events
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay') || 
                e.target.classList.contains('modal-close')) {
                this.closeModal();
            }
        });

        // ESC key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        const activeModal = document.querySelector('.modal-overlay.active');
        if (!activeModal) return;

        activeModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // FAQ System
    initializeFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other FAQs
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });
                
                // Toggle current FAQ
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // WhatsApp Integration
    openWhatsAppConsultation() {
        const phoneNumber = '6281234567890'; // BWI WhatsApp number
        const message = encodeURIComponent('Halo, saya ingin berkonsultasi tentang wakaf. Mohon informasinya.');
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    }

    // Loading States
    showLoadingState(element = document.body) {
        this.isLoading = true;
        element.classList.add('loading');
    }

    hideLoadingState(element = document.body) {
        this.isLoading = false;
        element.classList.remove('loading');
    }

    // Toast Notifications
    showToast(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <span class="toast-message">${message}</span>
                <button class="toast-close">&times;</button>
            </div>
        `;

        document.body.appendChild(toast);

        // Animate in
        setTimeout(() => toast.classList.add('show'), 100);

        // Auto remove
        const removeToast = () => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        };

        setTimeout(removeToast, duration);

        // Manual close
        toast.querySelector('.toast-close').addEventListener('click', removeToast);
    }

    // Form Handling
    handleFormSubmit(event) {
        const form = event.target;
        if (!form.classList.contains('bwi-form')) return;

        event.preventDefault();
        this.submitForm(form);
    }

    async submitForm(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        this.showLoadingState(form);

        try {
            // Simulate API call
            await this.delay(1000);
            
            this.showToast('Data berhasil dikirim!', 'success');
            form.reset();
        } catch (error) {
            this.showToast('Terjadi kesalahan. Silakan coba lagi.', 'error');
        } finally {
            this.hideLoadingState(form);
        }
    }

    // Utility Functions
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Scroll Handler
    handleScroll() {
        const navbar = document.querySelector('.navbar');
        const scrolled = window.scrollY > 50;
        
        if (navbar) {
            navbar.classList.toggle('scrolled', scrolled);
        }

        // Update progress bar
        const progress = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        const progressBar = document.querySelector('.scroll-progress');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    }

    // Resize Handler
    handleResize() {
        // Handle responsive changes
        this.updateViewportHeight();
    }

    updateViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    // Touch Handler for mobile interactions
    handleTouchStart(event) {
        // Add haptic feedback for supported devices
        if (navigator.vibrate && event.target.closest('.btn, .card, .nav-item')) {
            navigator.vibrate(10);
        }
    }

    // Lazy Loading
    initializeLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Tooltips
    initializeTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        tooltipElements.forEach(element => {
            element.addEventListener('mouseenter', this.showTooltip.bind(this));
            element.addEventListener('mouseleave', this.hideTooltip.bind(this));
        });
    }

    showTooltip(event) {
        const element = event.target;
        const text = element.dataset.tooltip;
        
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        document.body.appendChild(tooltip);

        const rect = element.getBoundingClientRect();
        tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
        
        setTimeout(() => tooltip.classList.add('show'), 100);
    }

    hideTooltip() {
        const tooltip = document.querySelector('.tooltip');
        if (tooltip) {
            tooltip.classList.remove('show');
            setTimeout(() => tooltip.remove(), 200);
        }
    }

    // Service Worker Setup
    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered:', registration);
                })
                .catch(error => {
                    console.log('SW registration failed:', error);
                });
        }
    }

    // Mock Data Functions
    loadMockData() {
        // This would typically load from an API
        this.wakafData = this.getMockWakafData();
        this.nazhirData = this.getMockNazhirData();
        this.regionalData = this.getMockRegionalData();
        this.faqData = this.getMockFAQData();
    }

    getMockWakafData() {
        return [
            { label: 'Jan', value: 45000000000 },
            { label: 'Feb', value: 52000000000 },
            { label: 'Mar', value: 48000000000 },
            { label: 'Apr', value: 61000000000 },
            { label: 'May', value: 55000000000 },
            { label: 'Jun', value: 67000000000 }
        ];
    }

    getMockNazhirData() {
        return [
            {
                name: 'Badan Wakaf Indonesia',
                assets: 12452332000,
                programs: 156,
                rating: 4.9,
                type: 'BWI',
                logo: 'img/bwi-logo.png'
            },
            {
                name: 'Yayasan Darul Hikam',
                assets: 8750000000,
                programs: 89,
                rating: 4.8,
                type: 'Non-BWI',
                logo: 'img/darul-hikam.png'
            },
            {
                name: 'LAZNAS Al-Hikmah',
                assets: 6200000000,
                programs: 67,
                rating: 4.7,
                type: 'Non-BWI',
                logo: 'img/al-hikmah.png'
            }
        ];
    }

    getMockRegionalData() {
        return [
            { region: 'Jawa Barat', value: 85000000000 },
            { region: 'DKI Jakarta', value: 92000000000 },
            { region: 'Jawa Timur', value: 78000000000 },
            { region: 'Jawa Tengah', value: 65000000000 },
            { region: 'Sumatera Utara', value: 45000000000 }
        ];
    }

    getMockFAQData() {
        return [
            {
                question: 'Apa itu wakaf?',
                answer: 'Wakaf adalah perbuatan hukum wakif untuk memisahkan dan/atau menyerahkan sebagian harta benda miliknya untuk dimanfaatkan selamanya atau untuk jangka waktu tertentu sesuai dengan kepentingannya guna keperluan ibadah dan/atau kesejahteraan umum menurut syariah.'
            },
            {
                question: 'Siapa yang bisa menjadi nazhir?',
                answer: 'Nazhir dapat berupa perseorangan, organisasi, atau badan hukum yang memenuhi persyaratan yang ditetapkan oleh BWI dan telah mendapat sertifikat dari BWI.'
            },
            {
                question: 'Bagaimana cara mewakafkan harta?',
                answer: 'Untuk mewakafkan harta, Anda perlu melakukan ikrar wakaf di hadapan PPAIW (Pejabat Pembuat Akta Ikrar Wakaf) dengan membawa dokumen yang diperlukan seperti sertifikat tanah, identitas, dan dokumen pendukung lainnya.'
            }
        ];
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.bwiApp = new BWIApp();
});

// Global functions for backward compatibility
function navigateTo(url) {
    window.bwiApp.navigateTo(url);
}

function showModal(modalId) {
    window.bwiApp.showModal(modalId);
}

function closeModal() {
    window.bwiApp.closeModal();
}

function openWhatsApp() {
    window.bwiApp.openWhatsAppConsultation();
}