// Purchase Pro functionality
function purchasePro() {
    // TODO: Replace with your actual Gumroad or Payhip purchase link
    const purchaseUrl = 'https://gumroad.com/l/YOUR_PRODUCT_ID'; // PLACEHOLDER - Replace with your actual link
    // Alternative for Payhip: const purchaseUrl = 'https://payhip.com/b/YOUR_PRODUCT_ID';
    
    // Track purchase attempt (optional analytics)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'purchase_attempt', {
            'event_category': 'ecommerce',
            'event_label': 'pro_upgrade',
            'value': 9
        });
    }
    
    // Open purchase page in new tab
    window.open(purchaseUrl, '_blank');
}

// Add smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Add click tracking for features
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.addEventListener('click', function() {
            // Optional: Track feature clicks
            const featureName = this.querySelector('strong').textContent;
            console.log('Feature clicked:', featureName);
        });
    });
    
    // Add entrance animations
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
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.upgrade-card, .testimonial, .feature-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add button loading state
function showLoadingState(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="button-text">Laden...</span><span class="button-icon">⏳</span>';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

// Enhanced purchase function with loading state
const originalPurchasePro = purchasePro;
purchasePro = function() {
    const button = document.querySelector('.pro-button');
    showLoadingState(button);
    originalPurchasePro();
};

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.classList.contains('pro-button')) {
        purchasePro();
    }
});

// Optional: Add purchase success handling (for when user returns from payment)
function handlePurchaseSuccess() {
    // This function can be called when user returns from successful purchase
    // You might want to show a success message or redirect to a thank you page
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('purchase') === 'success') {
        showSuccessMessage();
    }
}

function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        ">
            ✅ Bedankt voor je aankoop! Je Pro features zijn nu actief.
        </div>
    `;
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Initialize on page load
handlePurchaseSuccess();

