// CryptoFuturesHub JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initReferralTracking();
    initNewsletterForm();
    initScrollAnimations();
    initTooltips();
    initSmoothScrolling();
});

// Referral Link Tracking
function initReferralTracking() {
    const referralButtons = document.querySelectorAll('.referral-btn');
    
    referralButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const exchange = this.getAttribute('data-exchange');
            const exchangeName = this.closest('tr')?.querySelector('strong')?.textContent || exchange;
            
            // Track the referral click
            trackReferralClick(exchange);
            
            // Show confirmation modal or toast
            showReferralConfirmation(exchangeName);
            
            // Add loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<span class="loading"></span> 연결 중...';
            this.disabled = true;
            
            // Reset button after delay
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 2000);
        });
    });
}

// Track referral clicks
function trackReferralClick(exchange) {
    fetch('/track-referral?exchange=' + encodeURIComponent(exchange), {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        }
    })
    .then(response => response.json())
    .then(data => {
        console.log('Referral click tracked:', data);
        
        // Store in localStorage for analytics
        const clicks = JSON.parse(localStorage.getItem('referralClicks') || '[]');
        clicks.push({
            exchange: exchange,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent
        });
        localStorage.setItem('referralClicks', JSON.stringify(clicks));
    })
    .catch(error => {
        console.error('Error tracking referral:', error);
    });
}

// Show referral confirmation
function showReferralConfirmation(exchangeName) {
    // Create toast notification
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-check-circle text-success me-2"></i>
            <strong>${exchangeName}</strong> 리퍼럴 링크로 이동합니다!
            <br><small>가입 시 보너스를 받으실 수 있습니다.</small>
        </div>
    `;
    
    // Add toast styles
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        border: 1px solid #28a745;
        border-radius: 8px;
        padding: 15px 20px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1050;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(toast);
    
    // Remove toast after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 4000);
}

// Newsletter Form
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const submitBtn = this.querySelector('button[type="submit"]');
        const email = emailInput.value.trim();
        
        if (!isValidEmail(email)) {
            showError('올바른 이메일 주소를 입력해주세요.');
            return;
        }
        
        // Show loading state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> 구독 중...';
        submitBtn.disabled = true;
        
        // Simulate API call (replace with actual endpoint)
        setTimeout(() => {
            // Success
            showSuccess('뉴스레터 구독이 완료되었습니다! 감사합니다.');
            form.reset();
            
            // Store subscription in localStorage
            const subscriptions = JSON.parse(localStorage.getItem('newsletterSubscriptions') || '[]');
            subscriptions.push({
                email: email,
                timestamp: new Date().toISOString()
            });
            localStorage.setItem('newsletterSubscriptions', JSON.stringify(subscriptions));
            
            // Reset button
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show success message
function showSuccess(message) {
    showNotification(message, 'success');
}

// Show error message
function showError(message) {
    showNotification(message, 'error');
}

// Generic notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'error' ? 'fa-exclamation-circle' : 
                 'fa-info-circle';
    
    const color = type === 'success' ? '#28a745' : 
                  type === 'error' ? '#dc3545' : 
                  '#17a2b8';
    
    notification.innerHTML = `
        <i class="fas ${icon} me-2"></i>
        ${message}
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        color: ${color};
        border: 1px solid ${color};
        border-radius: 8px;
        padding: 15px 20px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1050;
        max-width: 350px;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe cards and sections
    const elementsToAnimate = document.querySelectorAll('.card, .feature-icon, .table');
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
}

// Initialize Bootstrap tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Exchange comparison functionality
function compareExchanges(exchanges) {
    const comparison = exchanges.map(exchange => ({
        name: exchange.name,
        rating: exchange.rating,
        fees: parseFloat(exchange.fees.split(' - ')[0].replace('%', '')),
        leverage: parseInt(exchange.leverage.replace(/[^\d]/g, '')),
        bonus: exchange.bonus
    }));
    
    return comparison.sort((a, b) => b.rating - a.rating);
}

// Search functionality
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        const exchangeRows = document.querySelectorAll('tbody tr');
        
        exchangeRows.forEach(row => {
            const exchangeName = row.querySelector('strong').textContent.toLowerCase();
            const description = row.querySelector('small').textContent.toLowerCase();
            
            if (exchangeName.includes(query) || description.includes(query)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

// Analytics tracking
function trackPageView(page) {
    // Google Analytics tracking (replace with your GA ID)
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            page_title: document.title,
            page_location: window.location.href
        });
    }
    
    // Custom analytics
    const pageViews = JSON.parse(localStorage.getItem('pageViews') || '[]');
    pageViews.push({
        page: page,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        referrer: document.referrer
    });
    localStorage.setItem('pageViews', JSON.stringify(pageViews));
}

// Initialize page tracking
trackPageView(window.location.pathname);

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .loading {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255,255,255,.3);
        border-radius: 50%;
        border-top-color: #fff;
        animation: spin 1s ease-in-out infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
